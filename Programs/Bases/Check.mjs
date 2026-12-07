import fs from 'node:fs'; // Checks citations in a project's bases: that every link and named document exists, that every cited section exists in its document, that every index lists the documents in its folder, and that every approved idea is cited in its owning document. With subprojects, which have their own folder inside Bases, a document cited by name is searched first in the citing document's folder and then upward. It does not judge the content, because that requires judgment and is done by skills. Run by the skills listed in Common/Index.md from the project root, as explained in Common/Bases Management.md. If anything is wrong, it reports everything and exits with code 1. It also warns, without failing, when a document still has unfilled double-bracket template placeholders.
import path from 'node:path';


const Args = ParseArgs(process.argv.slice(2));
const BasesFolder = path.resolve(Args.folder ?? 'Bases'); // --folder allows testing the program with other bases. Without it, it uses the Bases folder of the project where it is run.
const ProjectRoot = path.dirname(BasesFolder); // Bases sit at the project root, so the root is the folder containing them.
const SkipFolders = new Set(['node_modules', '.git', 'Temp', 'Files', 'Secrets']); // When searching for a named document across the project, skip dependencies, git, and worktrees, which are huge and not project docs, Files, which holds the Director's material outside git and may contain thousands of files, and Secrets, where no AI or script ever searches.
const ApprovedIdeasFile = 'Approved Ideas.md';
const SectionCitation = /"([^"\n]+)",?\s+(?:in|of)\s+`([^`\n]+\.md)`/g; // A section cited with the document that contains it, such as "WhatsApp Chatbot" in `Approved Ideas.md`. Only counts when followed by in or of right before the document, since double quotes also quote standalone phrases.
const DecisionOwner = /`([^`/\\\n]+\.md)`,\s*"([^"\n]+)"/g; // The owning document and its section at the end of a decision, after the arrow, as required by the Decisions.md template.
const WhereItWillLive = /^\s*[-*]\s*\*\*Where it will live:\*\*\s*`([^`/\\\n]+\.md)`(?:,\s*"([^"\n]+)")?/; // The line of an approved idea with its owning document and, if named, its section in double quotes, as in the Approved Ideas.md template. Without quotes, such as for a new step, it is a description rather than a section.
const Errors = []; // Collects all issues so they are reported at once instead of one per run.
const Checked = { links: 0, names: 0, sections: 0 }; // How many citations of each type were checked, so the summary proves real checks ran.

if (!fs.existsSync(BasesFolder)) Stop('Could not find bases:',
	[`${BasesFolder} does not exist. Run the program from the project root where the Bases folder lives, or pass its path with --folder.`]);

const Documents = ReadDocuments(BasesFolder);
const HasSubfolders = [...Documents.keys()].some(relative => relative.includes('/')); // Whether bases contain documents in subfolders, such as subprojects. Without them, the index is checked directly by filename.
const ProjectDocuments = FindDocuments(ProjectRoot);
const Citations = FindSectionCitations(); // Section citations across all bases. Used by both section checks and approved ideas checks.
CheckLinks();
CheckNames();
CheckSections();
CheckIndex();
CheckApprovedIdeas();
const Unfilled = FindDoubleBrackets(); // Only warned, because partially filled bases do not break anything: they are filled when needed.
if (Unfilled.length > 0) console.warn(['Warning: these bases still have unfilled template placeholders in double square brackets:',
	...Unfilled.map(warning => `- ${warning}`)].join('\n'));
if (Errors.length > 0) Stop('The bases have broken citations:', Errors);
console.log([
	`Bases citations are valid. Checked ${Count(Documents.size, 'document', 'documents')}, with ${Count(Checked.links, 'link', 'links')},`,
	`${Count(Checked.names, 'named document', 'named documents')}, and ${Count(Checked.sections, 'cited section', 'cited sections')}.`,
].join(' '));


function ParseArgs(args) { // Reads --folder followed by its value. It is the only argument and is used to test the program with other bases.

	const parsed = {};
	for (let i = 0; i < args.length; i += 2) {

		const name = args[i].startsWith('--') ? args[i].slice(2) : null; // Without the leading double hyphen, or null if missing.
		const value = args[i + 1];
		if (name !== 'folder' || value === undefined) Stop('Could not parse arguments:',
			[`${args[i]} is unknown or missing its value. Run without arguments from the project root, or pass --folder with the path to the bases.`]);
		parsed[name] = value;

	}
	return parsed;

}


function ReadDocuments(folder) { // Reads every .md file in bases, with its lines, headings, and anchors. The key is its path inside bases using forward slashes.

	const documents = new Map();
	for (const relative of fs.readdirSync(folder, { recursive: true }).filter(file => file.endsWith('.md'))) {

		const filePath = path.join(folder, relative);
		const text = fs.readFileSync(filePath, 'utf8').replace(/```[\s\S]*?```/g, block => block.replace(/[^\n]/g, '')); // Code blocks are blanked out while preserving newlines so their examples do not count as citations and line numbers stay accurate.
		const lines = text.split(/\r?\n/);
		const headings = Headings(lines);
		const starts = lines.map(line => StripFormatting(line.replace(/^\s*(?:[-*+]|\d+\.)?\s*/, ''))); // How each line starts, without indentation, list markers, or bold formatting, because a cited section can also be a bold label at the start of a paragraph.
		const key = relative.replaceAll('\\', '/');
		documents.set(key, { relative: key, filePath, lines, headings, starts, anchors: Anchors(headings) });

	}
	return documents;

}


function Headings(lines, pattern = /^#{1,6}\s+(.+?)\s*#*\s*$/) { // Markdown headings from a list of lines, without formatting. Defaults to all levels, or a single level with a custom pattern.
	return lines.map(line => pattern.exec(line)?.[1]).filter(heading => heading !== undefined).map(StripFormatting);
}


function StripFormatting(text) { // Plain readable text without Markdown formatting: links keep their label, backticks and asterisks are removed, and whitespace is collapsed.
	return text.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/[`*]/g, '').replace(/\s+/g, ' ').trim();
}


function Anchors(headings) { // Anchors generated by GitHub and VS Code for headings: lowercase, punctuation stripped, spaces replaced with hyphens. Duplicate headings get -1, -2, and so on in order.

	const seen = new Map();
	return headings.map(heading => {

		const base = heading.toLowerCase().replace(/[^\p{L}\p{N}\s-]/gu, '').replace(/\s/g, '-'); // \p{L} and \p{N} preserve letters and numbers in any language, matching GitHub.
		const count = seen.get(base) ?? 0;
		seen.set(base, count + 1);
		return count === 0 ? base : `${base}-${count}`;

	});

}


function FindDocuments(folder) { // Names of all .md files in the project, to verify whether a named document exists anywhere. Skips folders in SkipFolders.

	const names = new Set();
	for (const entry of fs.readdirSync(folder, { withFileTypes: true })) {

		if (entry.isDirectory() && !SkipFolders.has(entry.name)) {
			for (const name of FindDocuments(path.join(folder, entry.name))) names.add(name);
		} else if (entry.isFile() && entry.name.endsWith('.md')) {
			names.add(entry.name);
		}

	}
	return names;

}


function FindSectionCitations() { // All sections cited with their document across bases, plus the owning document and section at the end of each decision. Skips citations wrapped inside outer double quotes as formatting examples.

	const citations = [];
	for (const [relative, doc] of Documents) {

		for (const [i, line] of doc.lines.entries()) {

			const reviewed = PartToCheck(relative, line);
			for (const match of reviewed.matchAll(SectionCitation)) {

				const quotesBefore = (reviewed.slice(0, match.index).match(/"/g) ?? []).length; // An odd number of double quotes before the match means it sits inside an outer quoted example.
				const citation = { relative, number: i + 1, section: StripFormatting(match[1]), cited: match[2] };
				if (quotesBefore % 2 === 0) citations.push(citation);

			}
			if (IsDecisions(relative)) for (const [, cited, section] of reviewed.matchAll(DecisionOwner)) citations.push(
				{ relative, number: i + 1, section: StripFormatting(section), cited });

		}

	}
	return citations;

}


function PartToCheck(relative, line) { // The portion of a line to check. In Decisions.md (project or subproject), only the part after the arrow is checked, because the rest is history and may name renamed or removed documents. Replaced decisions are skipped entirely.

	if (!IsDecisions(relative)) {
		return line;
	} else if (line.includes('*[Replaced by') || !line.includes('→')) {
		return '';
	} else {
		return line.slice(line.lastIndexOf('→') + 1);
	}

}


function IsDecisions(relative) { // Whether a base document is a decisions log, at the project or subproject level.
	return path.posix.basename(relative) === 'Decisions.md';
}


function SearchUpward(folder, name) { // Finds a document by name in the given bases folder or, if absent, in the nearest parent folder up to the root of Bases. Implements the subproject rule: parent documents apply downward, and a local document with the same name takes precedence.

	let current = folder;
	while (current !== '.' && !Documents.has(`${current}/${name}`)) current = path.posix.dirname(current); // Searched verbatim without normalization, so relative citations like ./Rules.md are not matched.
	return Documents.get(current === '.' ? name : `${current}/${name}`);

}


function CitedDocument(relative, name) { // Resolves a document cited by name from a base document: nearest upward from its folder, or if none, the unique match inside subfolders (such as a subproject doc cited from the root). Returns undefined if no base document has that name (for example AGENTS.md), and null if ambiguous or in a sibling branch.

	const folder = path.posix.dirname(relative);
	const upward = SearchUpward(folder, name);
	const matching = [...Documents.values()].filter(doc => path.posix.basename(doc.relative) === name);
	const inside = matching.filter(doc => folder === '.' || doc.relative.startsWith(`${folder}/`));
	if (upward !== undefined) {
		return upward;
	} else if (matching.length === 0) {
		return undefined;
	} else if (inside.length === 1) {
		return inside[0];
	} else {
		return null; // Exists in bases, but in another branch such as a sibling subproject or multiple times inside, so the caller reports it as ambiguous.
	}

}


function CheckLinks() { // Every Markdown link to another file must point to an existing file, and if it has an anchor, that section must exist. External URLs are skipped.

	for (const [relative, doc] of Documents) {

		for (const [i, line] of doc.lines.entries()) {

			const withoutCode = PartToCheck(relative, line).replace(/`[^`]*`/g, ''); // Strip inline code spans so code examples are not treated as links.
			for (const [, target] of withoutCode.matchAll(/\[[^\]]*\]\(([^)\s]+)[^)]*\)/g)) {
				if (!/^[a-z][a-z0-9+.-]*:/i.test(target)) CheckLink(relative, doc, i + 1, target); // Links starting with a scheme such as https: or mailto: point outside the project.
			}

		}

	}

}


function CheckLink(relative, doc, number, target) { // Verifies a single link: the target file exists and, if an anchor is present, the section exists. A bare anchor like #pricing targets the same document.

	Checked.links++;
	const [encodedPath, anchor] = target.split('#');
	const resolve = text => path.resolve(path.dirname(doc.filePath), text); // Links are relative to the document containing them.
	const targetPath = encodedPath === '' ? doc.filePath : Decode(encodedPath, resolve); // Links are URL-encoded, such as Pending%20Steps.md.
	const decodedAnchor = anchor === undefined ? undefined : Decode(anchor, text => text.toLowerCase()); // Null if malformed, which fails to match any section.
	if (targetPath === null || !fs.existsSync(targetPath)) {
		Errors.push(`${relative}, line ${number}: link to ${target} does not point to any file.`);
	} else if (decodedAnchor !== undefined && targetPath.endsWith('.md') && !AnchorsOf(targetPath).includes(decodedAnchor)) {
		Errors.push(
			`${relative}, line ${number}: link to ${target} reaches its document, but that document has no section #${anchor}.`);
	}

}


function Decode(text, after) { // Decodes URL-encoded link segments such as %20 and applies after. Returns null if malformed so the link is reported as broken.

	try {
		return after(decodeURIComponent(text));
	} catch {
		return null;
	}

}


function AnchorsOf(filePath) { // Returns the anchors of a Markdown document: cached if it is in bases, or read from disk otherwise.

	const doc = [...Documents.values()].find(d => d.filePath === filePath);
	if (doc !== undefined) {
		return doc.anchors;
	} else {
		const lines = fs.readFileSync(filePath, 'utf8').replace(/```[\s\S]*?```/g, '').split(/\r?\n/);
		return Anchors(Headings(lines));
	}

}


function CheckNames() { // Every document named in backticks, such as `Pending Steps.md`, must exist in bases or somewhere in the project. Names with a folder path, such as `src/Index.md`, are skipped because they may belong to code or an upcoming step.

	const linesByName = new Map(); // Groups missing document mentions by citing document so each missing file is reported once per document.
	for (const [relative, doc] of Documents) {

		for (const [i, line] of doc.lines.entries()) {

			for (const [, name] of PartToCheck(relative, line).matchAll(/`([^`/\\\n]+\.md)`/g)) {

				const key = `${relative}|${name}`;
				Checked.names++;
				if (!ProjectDocuments.has(name)) linesByName.set(key, [...(linesByName.get(key) ?? []), i + 1]);

			}

		}

	}
	for (const [key, numbers] of linesByName) {

		const [relative, name] = key.split('|');
		Errors.push(
			`${relative}, ${numbers.length === 1 ? 'line' : 'lines'} ${List(numbers)}: names ${name}, which does not exist in bases or anywhere else in the project.`);

	}

}


function CheckSections() { // Every section cited with its document, such as "WhatsApp Chatbot" in `Approved Ideas.md`, must be a heading or the start of a paragraph (such as a bold label) in that document. Non-base documents are skipped, missing documents are already reported by CheckNames, and ambiguous base documents are reported.

	for (const citation of Citations) {

		const cited = CitedDocument(citation.relative, citation.cited);
		if (cited === null) {
			Errors.push(
				`${citation.relative}, line ${citation.number}: cites section "${citation.section}" in ${citation.cited}, which is ambiguous because it is not in this folder, not above it, and not unique inside it.`);
		} else if (cited !== undefined) {

			Checked.sections++;
			if (!HasSection(cited, citation.section)) Errors.push(
				`${citation.relative}, line ${citation.number}: cites section "${citation.section}" in ${citation.cited}, and that document has no heading or paragraph starting with that text.`);

		}

	}

}


function CheckIndex() { // Every base document must be listed in its index, via a link or in backticks, because the index defines the owning document for each topic. The root folder's index is Index.md, and each subproject can have its own.

	if (!Documents.has('Index.md')) Errors.push(
		'Bases do not have their index, Index.md, which defines the owning document for each topic.');
	const listed = new Map(); // Computed once per index since an index may list many documents.
	for (const relative of [...Documents.keys()].filter(r => r !== 'Index.md')) {

		const index = IndexOf(relative);
		if (index !== undefined && !listed.has(index.relative)) listed.set(index.relative, ListedIn(index));
		if (index !== undefined && !listed.get(index.relative).has(relative)) Errors.push(relative.includes('/') // Root documents report Index.md directly; subfolder documents report their specific index.
			? `${relative} is not listed in its index, ${index.relative}, which must list every document in its folder and each subproject index.`
			: `${relative} is not listed in the index, Index.md, which must list every document in bases.`);

	}

}


function IndexOf(relative) { // The index that must list a document: the nearest Index.md upward from its folder. For a subproject's own Index.md, search starts in the parent folder because the parent index points to it.
	const folder = path.posix.dirname(relative);
	return SearchUpward(path.posix.basename(relative) === 'Index.md' ? path.posix.dirname(folder) : folder, 'Index.md');
}


function ListedIn(index) { // Documents named in an index. Without subfolders, any link or backtick mention ending in the filename counts. With subfolders, each mention is resolved relative to the index folder because two documents in different folders can share a name.

	const text = index.lines.join('\n');
	const linked = [...text.matchAll(/\]\(([^)#\s]+)/g)].map(m => Decode(m[1], p => p)); // Links are URL-encoded, such as Pending%20Steps.md, and become null if malformed.
	if (!HasSubfolders) {

		const inBackticks = [...text.matchAll(/`([^`\n]+\.md)`/g)].map(m => m[1]);
		return new Set([...linked, ...inBackticks].filter(p => p !== null).map(p => path.basename(p)));

	} else {

		const target = p => path.relative(BasesFolder, path.resolve(path.dirname(index.filePath), p)).replaceAll('\\', '/'); // Path inside bases resolved from the index folder.
		const fromRoot = p => path.relative(BasesFolder, path.resolve(ProjectRoot, p)).replaceAll('\\', '/'); // Same path when written from the project root, such as Bases/Product/Rules.md.
		const withoutLinks = text.replace(/\[[^\]]*\]\(([^)#\s]*)[^)]*\)/g, (link, p) => p === '' ? link : ''); // A link to another file names only its target, so its display text does not count as an extra mention. Same-file anchor links keep their text.
		const inBackticks = [...withoutLinks.matchAll(/`([^`\n]+\.md)`/g)].map(m => m[1]);
		const mentioned = inBackticks.map(p => // A backtick mention resolves from the index folder or project root. If neither matches, such as <Project>/Bases/Rules.md, fall back to basename.
			[target(p), fromRoot(p)].find(candidate => Documents.has(candidate)) ?? path.basename(p));
		return new Set([...linked.filter(p => p !== null).map(target), ...mentioned]); // Links name only their target.

	}

}


function HasSection(doc, section) { // Whether a document has the given section: an exact heading match or a paragraph starting with that text (such as a bold label).
	return doc.headings.includes(section) || doc.starts.some(start => start.startsWith(section));
}


function CheckApprovedIdeas() { // Every idea in Approved Ideas.md (project or subproject) is an H3 heading stating where it will live: its owning document and, if named, its section. The owning document must exist in bases and cite the idea so anyone reading that topic knows about it, and the named section must exist.

	const all = [...Documents.values()].filter(doc => path.posix.basename(doc.relative) === ApprovedIdeasFile); // Project and all subprojects.
	for (const ideas of all) {
		for (const idea of IdeasIn(ideas)) CheckIdea(idea, ideas);
	}

}


function IdeasIn(doc) { // Extracts ideas from Approved Ideas.md, each with its name, line number, and "Where it will live" target. An idea spans from its H3 heading to the next heading.

	const ideas = [];
	let current = null;
	for (const [i, line] of doc.lines.entries()) {

		const heading = /^###\s+(.+?)\s*#*\s*$/.exec(line)?.[1];
		const where = WhereItWillLive.exec(line);
		if (heading !== undefined) {
			current = { name: StripFormatting(heading), number: i + 1, owner: undefined, section: undefined };
			ideas.push(current);
		} else if (/^#{1,2}\s/.test(line)) {
			current = null; // A higher-level heading, such as a priority section, closes the previous idea.
		} else if (where !== null && current !== null) {
			current.owner = where[1];
			current.section = where[2] === undefined ? undefined : StripFormatting(where[2]);
		}

	}
	return ideas;

}


function CheckIdea(idea, ideas) { // Checks one approved idea: it specifies where it will live, its owning document exists in the same folder in bases and cites the idea, and the named section exists.

	const prefix = `${ideas.relative}, line ${idea.number}: idea "${idea.name}"`;
	const folder = path.posix.dirname(ideas.relative);
	const owner = idea.owner === undefined ? undefined : Documents.get(folder === '.' ? idea.owner : `${folder}/${idea.owner}`); // The owning document lives in the same folder as its ideas list.
	if (idea.owner === undefined) {
		Errors.push(
			`${prefix} does not state where it will live, with its owning document in backticks, as required by the template.`);
	} else if (owner === undefined && [...Documents.keys()].some(r => path.posix.basename(r) === idea.owner)) {
		Errors.push(
			`${prefix} points to ${idea.owner}, which is not in the same folder as its ideas list: an idea belongs in the list of its owning document's folder.`);
	} else if (owner === undefined) {
		Errors.push(`${prefix} points to ${idea.owner}, which is not in bases.`);
	} else {

		const ownerCitations = Citations.filter(c => c.relative === owner.relative && CitedDocument(c.relative, c.cited) === ideas); // The citation must be in the owning document itself and point to this ideas file, not one in another folder.
		const cited = ownerCitations.some(c => c.section === idea.name);
		if (idea.section !== undefined) Checked.sections++;
		if (idea.section !== undefined && !HasSection(owner, idea.section)) Errors.push(
			`${prefix} points to section "${idea.section}" in ${idea.owner}, and that document has no heading or paragraph starting with that text.`);
		if (!cited) Errors.push(
			`${prefix} is not cited in ${idea.owner}, its owning document, which must cite "${idea.name}" in \`${ApprovedIdeasFile}\`.`);

	}

}


function FindDoubleBrackets() { // Documents that still contain unfilled double-bracket template placeholders, with their line numbers. Code blocks were already blanked out so examples do not count.

	const warnings = [];
	for (const [relative, doc] of Documents) {

		const numbers = doc.lines.flatMap((line, i) => line.includes('[[') ? [i + 1] : []);
		if (numbers.length > 0) warnings.push(`${relative}, ${numbers.length === 1 ? 'line' : 'lines'} ${List(numbers)}.`);

	}
	return warnings;

}


function Count(number, singular, plural) { // Formats a count with singular or plural noun, such as 1 link or 14 links.
	return `${number} ${number === 1 ? singular : plural}`;
}


function List(numbers) { // Joins numbers in natural English: 3, 7 and 12.
	return numbers.length === 1 ? String(numbers[0]) : `${numbers.slice(0, -1).join(', ')} and ${numbers.at(-1)}`;
}


function Stop(title, errors) { // Fails loudly: prints all errors and exits with code 1.
	console.error([title, ...errors.map(error => `- ${error}`)].join('\n'));
	process.exit(1);
}

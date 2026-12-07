import { execFileSync, spawnSync } from 'node:child_process'; // Prepares the public copy of a project. For Agentic Work itself it copies the tracked method files. For other projects it strips bases, history, and other workflow files and sections. The Director reviews and pushes the result from the public folder.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';


const [Source, Destination, ...Extras] = ParseArgs(process.argv.slice(2));
const AgenticWorkFolder = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..'); // The Agentic Work folder containing Programs.
const InSubfolder = path.basename(AgenticWorkFolder).toLowerCase() === 'method' &&
	!fs.existsSync(path.join(AgenticWorkFolder, '.git')); // The public copy has its own .git, even if someone names their folder Method.
const RepoFolder = InSubfolder ? path.dirname(AgenticWorkFolder) : AgenticWorkFolder;
const IsAgenticWork = fs.existsSync(Source) &&
	[RepoFolder, AgenticWorkFolder].some(folder => path.relative(fs.realpathSync(folder), fs.realpathSync(Source)) === ''); // Compares real paths to recognize the trusted clone where this Copy.mjs lives.
const TrustedPrivateGenerator = path.join(RepoFolder, 'Programs', 'Copy Agentic Work.mjs');
if (IsAgenticWork && InSubfolder) { // In the private development repo, always delegate to its trusted private generator (or fail loudly if missing) so code from an untrusted source is never executed.

	if (!fs.existsSync(TrustedPrivateGenerator)) Stop('Missing private Agentic Work generator:',
		[`${TrustedPrivateGenerator} does not exist.`]);
	const run = spawnSync(process.execPath, [TrustedPrivateGenerator, Destination, ...Extras], { stdio: 'inherit' });
	process.exit(run.status ?? 1);

}
if (Extras.length > 0) Stop('Could not parse arguments:',
	[`Extra arguments: ${Extras.join(' ')}. For regular projects, pass only two folders: source and destination.`]);
const ReadFolder = IsAgenticWork ? AgenticWorkFolder : Source; // Both the git file list and file contents come from the same folder.
const GitignoreTemplate = path.join(AgenticWorkFolder, 'Templates', 'Template .gitignore'); // Source of the workflow blocks stripped from .gitignore, matching what project setup copies into it.
const PermissionsTemplate = path.join(AgenticWorkFolder, 'Templates', 'Template .claude', 'settings.json');
const ReadRules = JSON.parse(fs.readFileSync(PermissionsTemplate, 'utf8')).permissions.deny;
const SecretPatterns = ReadRules.filter(rule => rule.startsWith('Read(**/')).map(rule => rule.slice(8, -1)); // Names the method forbids reading in any folder, such as .env.*, *.pem, and Secrets/**.
const SecretRegexes = SecretPatterns.map(pattern => {
	const [name, descendants] = pattern.split('/');
	const expr = name.replaceAll('.', '\\.').replaceAll('*', '[^/]*'); // The wildcard also matches leading-dot names.
	return new RegExp('(?:^|/)' + expr + (descendants ? '/' : '$'), 'i');
});
const FlowPaths = ['Bases/', 'History/', '.ignore', 'Files/', 'Outside Git.md'].map(p => p.toLowerCase()); // Workflow paths are compared case-insensitively. Entries ending with a slash are folders.
const SectionTitle = '## Agentic Work'; // A workflow project's AGENTS.md starts with this section from Templates/Project Agents.md.
const DashLine = /^-{10,}\s*$/; // The horizontal rule separating the Agentic Work section from project-specific instructions. May have trailing spaces or tabs.

CheckFolders();
const ReadRoot = fs.realpathSync(ReadFolder);
const Contents = new Map();
for (const filePath of ListFiles()) {

	const fullPath = path.join(ReadFolder, filePath);
	const real = fs.realpathSync(fullPath);
	if (IsAgenticWork && !IsInside(ReadRoot, real)) Stop('A symlink points outside the method folder:', [filePath]);
	if (!IsSecretPath(real)) Contents.set(filePath, fs.readFileSync(real)); // A symlink with an ordinary name cannot leak a secret either.

}
if (!IsAgenticWork) { // Agentic Work itself does not have a project AGENTS.md in git or the project blocks in its .gitignore.

	Contents.set('AGENTS.md', RemoveAgentsSection(ReadFromSource('AGENTS.md')));
	Contents.set('.gitignore', RemoveGitignoreBlocks(ReadFromSource('.gitignore')));
	CheckCopy();

}
UpdateDestination(); // Preserves local git-ignored files in the destination, even if the source contains a file with the same name.
for (const [filePath, content] of Contents) WriteFile(filePath, content);
ShowResult();


function ParseArgs(args) { // The two folders (project and public) as resolved paths, plus optional extra flags when delegating to the private Agentic Work generator.

	if (args.length < 2) Stop('Could not parse arguments:',
		[`Pass two folders: node "${path.relative(process.cwd(), fileURLToPath(import.meta.url))}" "project folder" "public folder".`]);
	return [path.resolve(args[0]), path.resolve(args[1]), ...args.slice(2)];

}


function CheckFolders() { // Before making changes, verify both folders exist, do not overlap, and the destination is a clean git repository.

	const errors = [];
	for (const folder of [Source, Destination])
		if (!fs.existsSync(folder)) errors.push(`${folder} does not exist.`);
	if (errors.length > 0) Stop('Could not find folders:', errors);
	const repo = IsAgenticWork ? RepoFolder : Source; // Even if Method/ is passed as source, the public folder must stay outside the entire private repository.
	const realRoot = fs.realpathSync(repo);
	const realDest = fs.realpathSync(Destination);
	if (IsInside(realRoot, realDest) || IsInside(realDest, realRoot)) Stop('Folders overlap:',
		['The public folder cannot be the project folder, inside it, or contain it.']); // Otherwise clearing the public folder would delete the project.
	if (!fs.existsSync(path.join(repo, '.git'))) Stop('Project is not a git repository:',
		[`${repo} has no .git, which is required to determine which files to copy.`]);
	if (!fs.existsSync(path.join(Destination, '.git'))) Stop('Public folder is not a git repository:',
		[`${Destination} has no .git. It must be the clone of the public repository.`]);
	const pending = Git(Destination, 'status', '--porcelain', '--untracked-files=normal');
	if (pending !== '') Stop('Public folder has uncommitted changes:',
		['Commit or discard them, then run the program again.', ...pending.split('\n')]);

}


function IsInside(folder, target) { // Includes the folder itself. A path on another drive is absolute, and one escaping the folder starts with '..'.
	const relative = path.relative(folder, target);
	return relative !== '..' && !relative.startsWith('..' + path.sep) && !path.isAbsolute(relative);
}


function ListFiles() { // When publishing the method, only tracked files are included. For other projects, untracked files allowed by .gitignore are also included.

	const others = IsAgenticWork ? [] : ['--others'];
	const secretFolders = SecretPatterns.filter(pattern => pattern.endsWith('/**')).map(pattern => '--exclude=' + pattern.slice(0, -2)); // Git skips these entire folders when scanning untracked files.
	const listed = Git(ReadFolder, 'ls-files', '--cached', ...others, '--exclude-standard', ...secretFolders,
		'-z', '--', '.').split('\0');
	const gitIgnored = new Set(Git(ReadFolder, 'ls-files', '--cached', '--ignored', '--exclude-standard', '-z', '--', '.')
		.split('\0')); // Respects ignore rules added after a file was already tracked.
	return [...new Set(listed)].filter(p => p !== '' && !gitIgnored.has(p) && !IsSecretPath(p)
		&& (IsAgenticWork || !IsExcluded(p))
		&& fs.statSync(path.join(ReadFolder, p), { throwIfNoEntry: false })?.isFile()); // A deleted file may still appear in the git index.

}


function IsSecretPath(p) { // Checks the path before reading, even if the secret was already tracked or missing from .gitignore.
	const normalized = p.split(path.sep).join('/');
	return SecretRegexes.some(pattern => pattern.test(normalized));
}


function IsExcluded(p) { // Whether a path matches excluded workflow paths. Entries ending in '/' match whole folders; others match exact filenames so similarly prefixed files are not excluded.
	const lower = p.toLowerCase();
	return FlowPaths.some(excluded => excluded.endsWith('/') ? lower.startsWith(excluded) : lower === excluded);
}


function ReadFromSource(p) { // Reads a text file that must be transformed before copying. Stops if it is not among the copied files.
	if (!Contents.has(p)) Stop(`Could not find ${p}:`, [`${path.join(ReadFolder, p)} is not among the files to be copied.`]);
	return Contents.get(p).toString('utf8');
}


function RemoveAgentsSection(text) { // Removes the Agentic Work section from AGENTS.md, from its title on the first line through the dashed separator and following blank lines, leaving only project-specific instructions.

	const lines = text.split('\n');
	const end = lines.findIndex(line => DashLine.test(line));
	if (lines[0] !== SectionTitle || end === -1) Stop('AGENTS.md does not have the expected format:',
		[`It must start with ${SectionTitle} followed later by a line of dashes separating it from project-specific content.`]);
	let next = end + 1;
	while (next < lines.length && lines[next].trim() === '') next++;
	return lines.slice(next).join('\n');

}


function RemoveGitignoreBlocks(text) { // Removes the template blocks mentioning bases, history, or Files from .gitignore by exact match. Other template blocks, such as Temp/, remain because project code also uses them.

	const flowBlocks = fs.readFileSync(GitignoreTemplate, 'utf8').split(/\n\s*\n/).map(block => block.trim())
		.filter(block => block.includes('/Bases/') || block.includes('/History/') || block.includes('/Files/') ||
			block.includes('/Historial/') || block.includes('/Archivos/'));
	let result = text;
	for (const block of flowBlocks) {

		if (!result.includes(`\n\n${block}`)) Stop('.gitignore is missing a template block:',
			[`Could not find, preceded by a blank line, the block starting with ${block.split('\n')[0]}. It may have changed in the template or in the project.`]);
		result = result.replace(`\n\n${block}`, '');

	}
	return result;

}


function CheckCopy() { // Final check on the files to be copied for a project, ensuring nothing from the workflow section or blocks leaked into AGENTS.md or .gitignore.

	const errors = [];
	const agents = Contents.get('AGENTS.md');
	const gitignore = Contents.get('.gitignore');
	if (agents.includes(SectionTitle)) errors.push(`AGENTS.md still contains the ${SectionTitle} section.`);
	if (gitignore.includes('/Bases/') || gitignore.includes('/History/') || gitignore.includes('/Files/') ||
		gitignore.includes('/Historial/') || gitignore.includes('/Archivos/'))
		errors.push('.gitignore still mentions /Bases/, /History/, or /Files/.');
	if (errors.length > 0) Stop('The copy still contains workflow items:', errors);

}


function UpdateDestination() {

	const previous = Git(Destination, 'ls-files', '--cached', '-z').split('\0').filter(Boolean);
	const candidates = [...new Set([...previous, ...Contents.keys()])];
	const check = spawnSync('git', ['check-ignore', '--no-index', '-z', '--stdin'], {
		cwd: Destination, encoding: 'utf8', input: candidates.join('\0') + '\0'
	}); // Queries destination ignore rules before replacing its .gitignore. --no-index applies them even to tracked files.
	if (check.status !== 0 && check.status !== 1) Stop('Could not query destination ignore rules:',
		[check.error?.message || check.stderr]);
	const ignored = new Set(check.stdout.split('\0').filter(Boolean)); // Exit code 1 means no path is ignored.
	for (const p of ignored) Contents.delete(p);

	const locals = Git(Destination, 'ls-files', '--others', '--ignored', '--exclude-standard', '--directory', '-z');
	for (const p of [...locals.split('\0').filter(Boolean), ...ignored]) {

		for (let parent = p.replace(/\/$/, ''); parent !== '.'; parent = path.posix.dirname(parent))
			if (Contents.has(parent)) Stop('The copy would overwrite a folder containing local ignored files:', [parent]);

	}

	const folders = new Set();
	for (const p of previous) {

		if (ignored.has(p)) continue;
		fs.unlinkSync(path.join(Destination, p)); // Removes only git-tracked files. Unlinking a symlink itself avoids writing through it.
		for (let parent = path.posix.dirname(p); parent !== '.'; parent = path.posix.dirname(parent)) folders.add(parent);

	}
	for (const folder of [...folders].sort((a, b) => b.length - a.length)) {

		const fullPath = path.join(Destination, folder);
		if (fs.readdirSync(fullPath).length === 0) fs.rmdirSync(fullPath); // Removes child folders first and only if empty.

	}

}


function WriteFile(p, content) { // Writes a file into the public folder at the same relative path, creating parent folders as needed.
	fs.mkdirSync(path.dirname(path.join(Destination, p)), { recursive: true });
	fs.writeFileSync(path.join(Destination, p), content);
}


function ShowResult() { // Prints what changed in the public folder since its last commit so the Director can review before committing.

	const changes = Git(Destination, 'status', '--short', '--untracked-files=all');
	if (changes === '') {
		console.log(`The public copy matches its last commit: nothing new to push. Copied ${Contents.size} files.`);
	} else {

		console.log(`Copied ${Contents.size} files. Changes in ${Destination} (?? new, M modified, D deleted):`);
		console.log(changes);
		console.log('\nNothing was staged, committed, or pushed: review and commit from the public folder.');

	}

}


function Git(folder, ...args) { // Runs git in a folder and returns its trimmed output. Used only for read-only inspection.
	return execFileSync('git', args, { cwd: folder, encoding: 'utf8' }).trimEnd();
}


function Stop(title, errors) { // Fails loudly: prints all errors and exits with code 1.
	console.error([title, ...errors.map(error => `- ${error}`)].join('\n'));
	process.exit(1);
}

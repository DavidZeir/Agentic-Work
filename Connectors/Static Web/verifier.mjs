import { spawn, spawnSync } from 'node:child_process'; // Verifier template for static websites. Copy this file to Programs/verifier.mjs and update the top constants if your project uses different folders.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { StartServer, ResolveSiteFile } from './start.mjs';


const ProjectFolder = fileURLToPath(new URL('../', import.meta.url));
const SiteFolder = 'site'; // Replace with the folder where the site files live, such as 'public'.
const MainPages = ['index.html']; // HTML pages that must exist, be non-empty, and respond 200 in full mode.
const TestsFolder = 'tests'; // Optional folder with *.test.mjs, *.test.js, or *.test.cjs files for node --test.
const TestSuffixes = ['.test.mjs', '.test.js', '.test.cjs'];
const FullOnlyTestFolders = new Set(['heavy', 'ui']); // Subfolders inside tests/ that run only in full mode.
const LightTestsLimitMs = 5000; // Reference threshold for light tests. Exceeding it prints a warning without failing.


async function RunVerifier() {

	const mode = process.argv.slice(2).join(' '); // Joins all words after npm run verifier so extra arguments are rejected.
	if (mode !== 'light' && mode !== 'full') // Without a valid mode keyword, the Verifier halts instead of picking one on its own.
		Fail(`The Verifier requires a mode keyword${mode ? `, and does not recognize '${mode}'` : ''}. Run it with npm run verifier light, or with npm run verifier full.`);
	const full = mode === 'full';
	const siteRoot = path.join(ProjectFolder, SiteFolder);
	if (!statSync(siteRoot, { throwIfNoEntry: false })?.isDirectory())
		Fail(`Site folder does not exist: ${SiteFolder}.`);
	CheckMainPages(siteRoot);
	const linksByPage = CheckLocalLinks(siteRoot);
	CheckJsSyntax(siteRoot);
	CheckCssSyntax(siteRoot);
	if (!full) {
		await RunTests(false, null);
	} else {

		const { server, url } = await StartServer({ siteFolder: siteRoot }); // Starts on the worktree-derived port and takes the next free one if busy.
		try {
			await CheckPagesAndAssetsOverHttp(url, linksByPage);
			await RunTests(true, url);
		} finally {
			server.closeAllConnections?.(); // Closes pending keep-alive connections so the server exits immediately.
			await new Promise(resolve => server.close(resolve));
		}

	}
	console.log(`\nThe ${mode} Verifier passed.`);

}


function CheckMainPages(siteRoot) {

	console.log('\n> Checking main pages');
	const errors = [];
	for (const page of MainPages) {

		const filePath = path.join(siteRoot, page);
		if (!statSync(filePath, { throwIfNoEntry: false })?.isFile())
			errors.push(`Missing ${SiteFolder}/${page}.`);
		else if (readFileSync(filePath, 'utf8').trim() === '')
			errors.push(`${SiteFolder}/${page} is empty.`);

	}
	if (errors.length > 0) Fail(`The Verifier failed on main pages:\n${errors.map(e => `  - ${e}`).join('\n')}`);

}


function CheckLocalLinks(siteRoot) { // Checks that local href and src attributes in every HTML file point to servable files inside the site and returns URL paths per page.

	console.log('\n> Checking local paths in HTML');
	const htmlFiles = ListFiles(siteRoot, ['.html']);
	const linksByPage = new Map();
	const errors = [];
	for (const file of htmlFiles) {

		const siteRelative = path.relative(siteRoot, file).replaceAll('\\', '/');
		const baseUrl = `http://127.0.0.1/${siteRelative}`;
		const stripped = readFileSync(file, 'utf8')
			.replace(/<!--[\s\S]*?-->/g, '')
			.replace(/<(?:script|style)\b[^>]*>[\s\S]*?<\/(?:script|style)>/gi, ''); // Ignores HTML comments and inner content of script and style tags.
		const localPaths = new Set();
		for (const [tag] of stripped.matchAll(/<[a-z](?:[^>"']|"[^"]*"|'[^']*')*>/gi)) { // Reads only real attributes inside opening tags, respecting quotes and ignoring plain text or data-href.

			for (const match of tag.matchAll(/\s(?:href|src)\s*=\s*(?:"([^"]+)"|'([^']+)'|([^\s"'=<>`]+))/gi)) {

				const rawTarget = (match[1] ?? match[2] ?? match[3] ?? '').trim();
				if (IsExternalOrAnchor(rawTarget)) continue;
				const withoutQuery = rawTarget.split(/[?#]/)[0];
				if (withoutQuery === '') continue;
				const urlPath = new URL(withoutQuery, baseUrl).pathname; // Resolves relative and absolute paths just like a browser.
				const result = ResolveSiteFile(siteRoot, urlPath);
				if (result.status !== 'file')
					errors.push(`${SiteFolder}/${siteRelative} points to '${rawTarget}', which is not a servable file.`);
				else
					localPaths.add(urlPath);

			}

		}
		linksByPage.set(siteRelative, [...localPaths]);

	}
	if (errors.length > 0) Fail(`The Verifier found broken local paths:\n${errors.map(e => `  - ${e}`).join('\n')}`);
	return linksByPage;

}


function IsExternalOrAnchor(target) {
	return target === '' || target.startsWith('#') || /^[a-z][a-z0-9+.-]*:/i.test(target) || target.startsWith('//');
}


function CheckJsSyntax(siteRoot) { // Uses node --check to verify that no .js or .mjs file in the site has syntax errors.

	const jsFiles = ListFiles(siteRoot, ['.js', '.mjs']);
	if (jsFiles.length === 0) return;
	console.log('\n> Checking JavaScript syntax');
	for (const file of jsFiles) {

		const result = spawnSync(process.execPath, ['--check', file], { cwd: ProjectFolder, stdio: 'inherit' });
		if (result.status !== 0)
			Fail(`The Verifier found a syntax error in ${path.relative(ProjectFolder, file).replaceAll('\\', '/')}.`);

	}

}


function CheckCssSyntax(siteRoot) { // Checks basic structural errors in each CSS file: unclosed comments and unbalanced delimiters, respecting quoted strings.

	const cssFiles = ListFiles(siteRoot, ['.css']);
	if (cssFiles.length === 0) return;
	console.log('\n> Checking CSS syntax');
	const errors = [];
	for (const file of cssFiles) {

		const relativePath = path.relative(ProjectFolder, file).replaceAll('\\', '/');
		const issue = CheckCssStructure(readFileSync(file, 'utf8'));
		if (issue) errors.push(`${relativePath} ${issue}`);

	}
	if (errors.length > 0) Fail(`The Verifier found CSS errors:\n${errors.map(e => `  - ${e}`).join('\n')}`);

}


function CheckCssStructure(text) { // Scans CSS distinguishing strings, escapes, and comments to verify {}, (), and [] balance.

	const closers = { '{': '}', '(': ')', '[': ']' };
	const closingSet = new Set(Object.values(closers));
	let quote = '';
	let inComment = false;
	const stack = [];
	for (let i = 0; i < text.length; i++) {

		const current = text[i];
		const next = text[i + 1];
		if (inComment) {
			if (current === '*' && next === '/') { inComment = false; i++; }
		} else if (quote !== '') {
			if (current === '\\') i++;
			else if (current === quote) quote = '';
		} else if (current === '/' && next === '*') {
			inComment = true;
			i++;
		} else if (current === '"' || current === "'") {
			quote = current;
		} else if (closers[current]) {
			stack.push(closers[current]);
		} else if (closingSet.has(current)) {
			if (stack.pop() !== current) return 'has unbalanced braces, parentheses, or brackets.';
		}

	}
	if (inComment) return 'has an unclosed comment.';
	if (stack.length > 0) return 'has unbalanced braces, parentheses, or brackets.';
	return null;

}


async function CheckPagesAndAssetsOverHttp(baseUrl, linksByPage) { // Verifies over real HTTP that each main page and its referenced local assets return status 200.

	console.log('\n> HTTP check of main pages and assets');
	const errors = [];
	const checked = new Set();
	for (const page of MainPages) {

		const normalized = page.replaceAll('\\', '/');
		const pagePath = normalized === 'index.html' ? '/' : `/${normalized}`;
		const response = await fetch(`${baseUrl}${pagePath}`);
		await response.body?.cancel();
		if (response.status !== 200) errors.push(`${pagePath} responded with status ${response.status}.`);
		for (const asset of linksByPage.get(normalized) ?? []) {

			if (checked.has(asset)) continue;
			checked.add(asset);
			const assetResponse = await fetch(`${baseUrl}${asset}`);
			await assetResponse.body?.cancel();
			if (assetResponse.status !== 200)
				errors.push(`${asset} (referenced from ${SiteFolder}/${normalized}) responded with status ${assetResponse.status}.`);

		}

	}
	if (errors.length > 0) Fail(`The Verifier failed the HTTP check:\n${errors.map(e => `  - ${e}`).join('\n')}`);

}


async function RunTests(full, siteUrl) { // Runs Node tests in tests/ if present. Uses async spawn so this process's HTTP server keeps serving in full mode.

	const testsRoot = path.join(ProjectFolder, TestsFolder);
	if (!existsSync(testsRoot)) return;
	const all = ListFiles(testsRoot, TestSuffixes);
	if (all.length === 0) {
		const scriptsInTests = ListFiles(testsRoot, ['.mjs', '.js', '.cjs']);
		if (scriptsInTests.length > 0)
			Fail(`The ${TestsFolder}/ folder contains JavaScript files, but none end in ${TestSuffixes.join(', ')}.`);
		return;
	}
	const selected = full ? all : all.filter(file => {
		const segments = path.relative(testsRoot, file).split(path.sep);
		return !segments.some(segment => FullOnlyTestFolders.has(segment));
	});
	if (selected.length === 0) return;
	console.log(`\n> Tests (${full ? 'full' : 'light'})`);
	const args = ['--test'];
	if (!full) args.push('--test-skip-pattern=^Fixed bug:'); // Light mode skips tests for previously fixed bugs.
	args.push(...selected);
	const start = Date.now();
	const env = siteUrl ? { ...process.env, SITE_URL: siteUrl } : process.env; // Exposes the temporary server URL to acceptance tests in full mode.
	const code = await new Promise((resolve, reject) => {
		const child = spawn(process.execPath, args, { cwd: ProjectFolder, env, stdio: 'inherit' });
		child.once('error', reject);
		child.once('close', status => resolve(status ?? 1));
	});
	if (code !== 0) Fail('The Verifier failed on tests.');
	const durationMs = Date.now() - start;
	if (!full && durationMs > LightTestsLimitMs) {
		const seconds = (Math.ceil(durationMs / 10) / 100).toFixed(2);
		console.warn(`\nWarning: Light tests took ${seconds} s and exceed the ${LightTestsLimitMs / 1000} s limit. Consider running /clean-tests or moving the slowest ones to ${TestsFolder}/heavy/.`);
	}

}


function ListFiles(folder, suffixes) {

	const found = [];
	for (const entry of readdirSync(folder, { withFileTypes: true })) {

		const fullPath = path.join(folder, entry.name);
		if (entry.isDirectory()) found.push(...ListFiles(fullPath, suffixes));
		else if (entry.isFile() && suffixes.some(suffix => entry.name.endsWith(suffix))) found.push(fullPath);

	}
	return found;

}


function Fail(message) {
	console.error(`\n${message}`);
	process.exit(1);
}


RunVerifier().catch(error => Fail(`Unexpected error in the Verifier: ${error.message}`));

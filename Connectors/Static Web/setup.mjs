import { execFileSync } from 'node:child_process'; // Template for npm run setup in static websites. Copy this file to Programs/setup.mjs and update SiteFolder and BaseFiles if your site uses different names.
import { readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';


const ProjectFolder = fileURLToPath(new URL('../', import.meta.url));
const SiteFolder = 'site'; // Replace with the folder where the site files live, such as 'public'.
const BaseFiles = ['index.html']; // Minimum files inside SiteFolder that must exist for the worktree to be considered ready.

try {

	CheckWorktree(); // Rejects the Director's main folder before installing or touching anything.
	const sitePath = path.join(ProjectFolder, SiteFolder);
	if (!statSync(sitePath, { throwIfNoEntry: false })?.isDirectory())
		throw new Error(`Missing folder '${SiteFolder}' in the worktree.`);
	for (const file of BaseFiles) {
		if (!statSync(path.join(sitePath, file), { throwIfNoEntry: false })?.isFile())
			throw new Error(`Missing base file '${SiteFolder}/${file}' in the worktree.`);
	}
	InstallDependenciesIfPresent();
	console.log('The worktree is ready.');

} catch (error) {
	console.error(`npm run setup stopped. ${error.message} Fix the issue and run setup again.`);
	process.exitCode = 1;
}


function CheckWorktree() {

	const options = { cwd: ProjectFolder, encoding: 'utf8' };
	const worktreeRoot = execFileSync('git', ['rev-parse', '--show-toplevel'], options).trimEnd();
	const worktrees = execFileSync('git', ['worktree', 'list', '--porcelain', '-z'], options); // Git lists the main folder first. NUL-terminated format preserves paths with spaces and non-ASCII characters.
	const mainRoot = worktrees.slice('worktree '.length, worktrees.indexOf('\0'));
	if (path.relative(mainRoot, worktreeRoot) === '')
		throw new Error('This is the main folder. Run npm run setup only in a worktree.');

}


function InstallDependenciesIfPresent() { // If the project has no dependencies in package.json, finishes without installing anything. If packages are added later (such as a linter or Playwright), runs npm ci.

	const packagePath = path.join(ProjectFolder, 'package.json');
	const pkg = JSON.parse(readFileSync(packagePath, 'utf8'));
	const hasDependencies = Object.keys(pkg.dependencies ?? {}).length > 0
		|| Object.keys(pkg.devDependencies ?? {}).length > 0;
	if (hasDependencies) {

		console.log('npm ci');
		const npmPath = process.env.npm_execpath; // When invoked via npm run setup, running npm through Node avoids Windows EINVAL on npm.cmd.
		if (npmPath)
			execFileSync(process.execPath, [npmPath, 'ci'], { cwd: ProjectFolder, stdio: 'inherit' });
		else
			execFileSync('npm', ['ci'], { cwd: ProjectFolder, stdio: 'inherit', shell: process.platform === 'win32' });

	}

}

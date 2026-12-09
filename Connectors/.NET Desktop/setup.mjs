import { execFileSync } from 'node:child_process'; // Template for npm run setup in .NET desktop apps. Copy this file to Programs/setup.mjs and update the top constants with your solution's names.
import { copyFileSync, mkdirSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';


const AppFolder = fileURLToPath(new URL('../', import.meta.url));
const RestoreProject = 'MyApp.Tests/MyApp.Tests.csproj'; // Restoring the test project usually covers the application and its helper projects as well.
const Resources = []; // Relative paths of local resources from 'Outside Git.md' that the app needs at runtime, such as models or helper executables. Never secrets.

try {

	const mainFolder = FindMainApp(); // Rejects the Director's main working folder before copying or restoring anything.
	for (const resource of Resources) {

		const source = path.join(mainFolder, resource);
		if (!statSync(source, { throwIfNoEntry: false })?.isFile())
			throw new Error(`Missing ${source}. Copy it to the main folder from the source listed in 'Outside Git.md'.`);

	}
	for (const resource of Resources) {

		const target = path.join(AppFolder, resource);
		mkdirSync(path.dirname(target), { recursive: true }); // Git also omits folders whose only file is an ignored resource.
		copyFileSync(path.join(mainFolder, resource), target); // Each worktree keeps its own files. Re-running the command copies the current versions from main.
		console.log(`Copied ${resource}`);

	}
	RestoreDependencies();
	console.log('The worktree is ready.');

} catch (error) {
	console.error(`npm run setup stopped. ${error.message} Fix the issue and run setup again.`);
	process.exitCode = 1;
}


function FindMainApp() {

	const options = { cwd: AppFolder, encoding: 'utf8' };
	const worktreeRoot = execFileSync('git', ['rev-parse', '--show-toplevel'], options).trimEnd();
	const worktrees = execFileSync('git', ['worktree', 'list', '--porcelain', '-z'], options); // Git lists the main folder first. NUL-terminated format preserves paths with spaces and non-ASCII characters.
	const mainRoot = worktrees.slice('worktree '.length, worktrees.indexOf('\0'));
	if (path.relative(mainRoot, worktreeRoot) === '')
		throw new Error('This is the main folder. Run npm run setup only in a worktree.');
	return path.join(mainRoot, path.relative(worktreeRoot, AppFolder)); // Preserves the subproject location inside the repository, whether it is a subfolder or at the root.

}


function RestoreDependencies() {

	console.log(`dotnet restore ${RestoreProject}`);
	try {
		execFileSync('dotnet', ['restore', RestoreProject], { cwd: AppFolder, stdio: 'inherit' });
	} catch (error) {
		throw new Error(`Check the .NET SDK and NuGet package access. Restore failed. ${error.message}`);
	}

}

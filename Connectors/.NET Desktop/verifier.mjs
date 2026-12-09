import { spawnSync } from 'node:child_process'; // Verifier template for .NET desktop apps. Copy this file to Programs/verifier.mjs and update the top constants with your solution's names.
import { existsSync, readdirSync, readFileSync, rmSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';


const AppFolder = fileURLToPath(new URL('../', import.meta.url));
const TestsFolder = 'MyApp.Tests'; // Replace with the test project folder.
const TestProject = `${TestsFolder}/${TestsFolder}.csproj`; // Building it also builds the application because the tests reference it.
const FormatProjects = ['MyApp/MyApp.csproj', TestProject]; // All .NET SDK projects that receive Directory.Build.props rules.
const ExtraConfigurations = ['Release']; // Extra configurations (or with #if symbols different from Debug) built in full mode across the test project and application.
const NamespacesByFolder = [['heavy', `${TestsFolder}.Heavy`], ['ui', `${TestsFolder}.Ui`]]; // Light mode skips heavy and UI tests by namespace, so every file in those folders declares its own.
const LightFilter = `FullyQualifiedName!~${TestsFolder}.Heavy.&FullyQualifiedName!~${TestsFolder}.Ui.&Name!~Fixed bug:`; // Designed for MSTest with VSTest, where Name is the test display name. Since !~ matches anywhere, the phrase 'Fixed bug:' is reserved in the display name. If the project uses another runner (such as xUnit or NUnit), adjust this filter.
const ResultsFolder = 'TestResults/Verifier'; // Covered by [Tt]est[Rr]esult*/ in .gitignore, including in subprojects, and keeps its own clean subfolder.
const TestReport = 'Verifier.trx';
const LightTestsLimitMs = 5000; // Reference threshold for light test execution, excluding build and dotnet test startup. Exceeding it prints a warning without failing.
const SlowestCount = 5;


function RunVerifier() {

	const mode = process.argv.slice(2).join(' '); // Joins all words after npm run verifier so extra arguments are also rejected.
	if (mode !== 'light' && mode !== 'full') // Without a valid mode keyword, the Verifier halts instead of picking one on its own.
		Fail(`The Verifier requires a mode keyword${mode ? `, and does not recognize '${mode}'` : ''}. Run it with npm run verifier light, or with npm run verifier full.`);
	const full = mode === 'full';
	CheckNamespaces();
	RunDotnet(['build', TestProject, '-c', 'Debug', '--no-restore']); // With TreatWarningsAsErrors and the rules in Directory.Build.props and .editorconfig, any warning stops the build.
	if (full) {

		for (const configuration of ExtraConfigurations) RunDotnet(['build', TestProject, '-c', configuration,
			'--no-restore']);
		for (const project of FormatProjects) { // dotnet format does not check referenced projects, so it runs one project at a time. Kept in full mode because it takes several seconds per project.
			RunDotnet(['format', 'style', project, '--verify-no-changes', '--no-restore']);
			RunDotnet(['format', 'analyzers', project, '--verify-no-changes', '--no-restore']);
		}

	}
	const tests = RunTests(full);
	if (!full) WarnIfLightTestsAreSlow(tests);
	console.log(`\nThe ${mode} Verifier passed.`);

}


function CheckNamespaces() { // If a file in heavy/ or ui/ does not declare its folder's namespace, its tests would slip into the Light Verifier.

	console.log(`\n> Checking namespaces in ${TestsFolder}`);
	const errors = [];
	for (const [folder, namespace] of NamespacesByFolder) {

		const root = path.join(AppFolder, TestsFolder, folder);
		if (existsSync(root)) {

			for (const file of readdirSync(root, { recursive: true }).filter(name => name.endsWith('.cs'))) {

				const relativePath = `${TestsFolder}/${folder}/${file.replaceAll('\\', '/')}`;
				const raw = readFileSync(path.join(root, file), 'utf8');
				if (raw.startsWith('\uFEFF'))
					errors.push(`${relativePath} has a UTF-8 BOM. Save it as UTF-8 without BOM.`);
				const code = raw.replace(/^\uFEFF/, '');
				const declared = [...code.matchAll(/^namespace\s+([^\s;{]+)/gm)].map(match => match[1]); // At column 0, where file-scoped namespace declarations live (IDE0161).
				if (declared.length !== 1 || declared[0] !== namespace)
					errors.push(`${relativePath} declares ${declared.join(', ') || 'no namespace'}, and must declare ${namespace}.`);

			}

		}

	}
	if (errors.length > 0) {
		const list = errors.map(error => `  - ${error}`).join('\n');
		Fail(`The Verifier failed the namespace check in ${TestsFolder}:\n${list}\nEvery file in heavy/ and ui/ must declare its folder's namespace so the Light Verifier skips its tests.`);
	}

}


function RunDotnet(args) { // Runs a dotnet command in the application folder, streaming output to the console, and stops the Verifier if it fails.

	const command = `dotnet ${args.map(arg => (arg.includes(' ') ? `"${arg}"` : arg)).join(' ')}`;
	console.log(`\n> ${command}`);
	const result = spawnSync('dotnet', args, { cwd: AppFolder, stdio: 'inherit' });
	if (result.status !== 0) Fail(`The Verifier failed on: ${command}${result.error ? `. ${result.error.message}` : ''}`);

}


function RunTests(full) { // Runs already-built tests and returns executed tests parsed from the TRX report written by dotnet test.

	rmSync(path.join(AppFolder, ResultsFolder), { recursive: true, force: true }); // Clears any report from a previous run so it cannot be mistaken for this one.
	const filter = full ? [] : ['--filter', LightFilter];
	RunDotnet(['test', TestProject, '-c', 'Debug', '--no-build', ...filter, '--results-directory', ResultsFolder, '--logger',
		`trx;LogFileName=${TestReport}`]);
	const reportPath = path.join(AppFolder, ResultsFolder, TestReport);
	if (!existsSync(reportPath))
		Fail(`The Verifier failed on tests: ${TestReport} was not generated. Check that ${TestsFolder} uses MSTest with VSTest.`);
	const report = readFileSync(reportPath, 'utf8');
	const executed = Number(/<Counters [^>]*\bexecuted="(\d+)"/.exec(report)?.[1] ?? 0);
	if (executed === 0) // dotnet test can exit 0 even when it ran no tests, for example if the project was not restored or the filter matched nothing.
		Fail(`The Verifier failed on tests: dotnet test executed 0 tests. Check that ${TestsFolder} is restored and that the filter matches tests.`);
	return ReadTests(report);

}


function ReadTests(report) { // Extracts each test from the report with its class, name, execution interval, and duration.

	const classes = new Map([...report.matchAll(/<UnitTest [^>]*\bid="([^"]+)"[^>]*>[\s\S]*?<TestMethod [^>]*\bclassName="([^"]+)"/g)]
		.map(match => [match[1], match[2]]));
	const tests = [...report.matchAll(/<UnitTestResult [^>]*>/g)].map(([tag]) => {

		const attr = name => DecodeXml(new RegExp(`\\b${name}="([^"]*)"`).exec(tag)?.[1] ?? '');
		const [hours, minutes, seconds] = attr('duration').split(':').map(Number); // Duration measured by the runner for the test, more accurate than endTime minus startTime.
		return { name: `${classes.get(attr('testId')) ?? ''}.${attr('testName')}`, start: Date.parse(attr('startTime')),
			end: Date.parse(attr('endTime')), durationMs: ((hours * 60 + minutes) * 60 + seconds) * 1000 };

	});
	return tests.filter(test => Number.isFinite(test.start) && Number.isFinite(test.end) && Number.isFinite(test.durationMs));

}


function DecodeXml(text) {
	return text.replaceAll('&quot;', '"').replaceAll('&apos;', "'").replaceAll('&lt;', '<').replaceAll('&gt;', '>')
		.replaceAll('&amp;', '&'); // &amp; goes last so already-decoded entities are not decoded twice.
}


function WarnIfLightTestsAreSlow(tests) { // Measures light test runtime from first start to last finish, excluding build and dotnet test startup, and warns without failing if it exceeds the limit.

	const totalMs = tests.length === 0 ? 0 : Math.max(...tests.map(test => test.end)) - Math.min(...tests.map(test => test.start));
	if (totalMs > LightTestsLimitMs) {

		const slowest = [...tests].sort((a, b) => b.durationMs - a.durationMs).slice(0, SlowestCount);
		const seconds = (Math.ceil(totalMs / 10) / 100).toFixed(2); // Rounds up to hundredths so a run slightly over 5 s does not print as 5.00 s.
		console.warn(`\nWarning: Light test execution took ${seconds} s and exceeds the ${LightTestsLimitMs / 1000} s limit.`);
		console.warn('Slowest tests:');
		for (const test of slowest) console.warn(`  - ${test.name} (${Math.round(test.durationMs)} ms)`);
		console.warn(`Consider running /clean-tests or moving the slowest ones to ${TestsFolder}/heavy/, with namespace ${TestsFolder}.Heavy.`);

	}

}


function Fail(message) {
	console.error(`\n${message}`);
	process.exit(1);
}


RunVerifier();

import fs from 'node:fs'; // Checks the Director's preferences against the rules and Models.json. Without flags it reads ~/.agentic-work/Preferences.json (skill package mode), with --integrated it reads Local/Preferences.json, and with --file it checks another copy. Exits with code 1 if preferences are invalid, or code 2 if the current session does not match.
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';


const Folder = path.dirname(fileURLToPath(import.meta.url)); // Programs/Preferences, the folder of this file and Models.json.
const Root = path.resolve(Folder, '..', '..'); // The Agentic Work folder, two levels above Programs/Preferences.
const Programs = ReadJson(path.join(Folder, 'Models.json'), 'Models.json has problems:'); // Accepted families and reasoning levels per program from Models.json. Preferences reference families rather than exact version names so model updates only touch Models.json.
const Roles = ['Leader', 'Implementer', 'StageReviewer', 'PrincipalReviewer']; // The four roles in each program section.
const RolesWithProgram = ['StageReviewer', 'PrincipalReviewer']; // Reviewers also specify their program because they are invoked from the terminal and can belong to any provider: if they match their section's program, there is no external reviewer.
const Stops = ['ReviewTests', 'ApprovePlan', 'ReviewEachStage', 'ApproveBeforePush']; // Director stops in the workflow. All can be disabled except ApproveBeforePush.
const MaxRounds = ['PlanReviewer', 'TestReviewer', 'StageReviewer', 'GateReviewer', 'FinalReviewer', 'ReviewAndFix']; // Maximum review rounds for each reviewer and for review-and-fix.
const Args = ParseArgs(process.argv.slice(2));
const PreferencesPath = Args.file ??
	(Args.integrated ? path.join(Root, 'Local', 'Preferences.json') : path.join(os.homedir(), '.agentic-work', 'Preferences.json')); // Defaults to ~/.agentic-work/Preferences.json (skill package). --integrated reads Local/Preferences.json and --file checks another copy.
const Errors = []; // Collects all errors to report them at once.

const MissingPreferencesMessage = Args.file !== undefined
	? `${PreferencesPath} does not exist. Check the path passed with --file or create that test copy.`
	: `${PreferencesPath} does not exist. ${Args.integrated ? 'Create it by copying the template in Templates/ that matches your subscriptions, as explained in Configuration.md.' : 'Activate /agentic-work (or $agentic-work:agentic-work / /skills in Codex) to create it in a guided flow from the package templates.'}`;
const Preferences = ReadJson(PreferencesPath, 'Preferences have problems:', MissingPreferencesMessage); // Reads directly without existsSync to distinguish ENOENT (missing file) from EACCES/EPERM (permission denied).
if (CheckKeys(Preferences, ['Models', 'Stops', 'MaxRounds', 'TwinTests', 'LinesForOwnStage',
	'SuggestDesignMcp', 'DirectorKnowledge'], 'the file')) {

	CheckModels(Preferences.Models);
	CheckStops(Preferences.Stops);
	CheckMaxRounds(Preferences.MaxRounds);
	if ('TwinTests' in Preferences && typeof Preferences.TwinTests !== 'boolean') Errors.push( // Boolean toggle; missing key is already reported by CheckKeys.
		'TwinTests must be true, so the Leader creates them after each stage, or false to skip them.');
	if ('LinesForOwnStage' in Preferences) CheckLinesForOwnStage(Preferences.LinesForOwnStage); // Missing key is already reported by CheckKeys.
	if ('SuggestDesignMcp' in Preferences && typeof Preferences.SuggestDesignMcp !== 'boolean') Errors.push( // Boolean toggle; the Director turns it off by declining once on this computer.
		'SuggestDesignMcp must be true, so design skills suggest connecting free MCP servers when missing, or false to skip the suggestion.');
	if ('DirectorKnowledge' in Preferences) CheckDirectorKnowledge(Preferences.DirectorKnowledge); // Missing key is already reported by CheckKeys.

}
if (Errors.length > 0) Stop('Preferences have problems:', Errors, 1);
if (Args.model !== undefined) CheckSession(Args.model, Args.reasoning);
if (Args.program !== undefined) CheckSessionProgram(Args.program);
console.log(Summary());


function ParseArgs(args) { // Reads --integrated (no value) and --file, --model, --reasoning, and --program (each followed by a value). --model works with or without --reasoning, --program cannot be combined with them, and --integrated cannot be combined with --file.

	const parsed = { integrated: false };
	for (let i = 0; i < args.length; i++) {

		if (args[i] === '--integrated') {
			parsed.integrated = true;
		} else {

			const name = args[i].startsWith('--') ? args[i].slice(2) : null; // Without the leading double hyphen, or null if missing.
			const value = args[++i];
			if (!['file', 'model', 'reasoning', 'program'].includes(name) || value === undefined) Stop('Could not parse arguments:',
				[`${args[i - 1]} is unknown or missing its value. Use --model (and optionally --reasoning) or --program alone, optionally --integrated, and --file to check another copy.`], 1);
			parsed[name] = value;

		}

	}
	if (parsed.integrated && parsed.file !== undefined) Stop('Could not parse arguments:',
		['Do not combine --integrated with --file: each selects a different preferences file.'], 1);
	if (parsed.reasoning !== undefined && parsed.model === undefined) Stop('Could not parse arguments:',
		['--reasoning requires --model: reasoning cannot be verified without knowing the session model.'], 1);
	if (parsed.program !== undefined && parsed.model !== undefined) Stop('Could not parse arguments:',
		['Do not combine --program with --model or --reasoning: use --model when the model is known, or --program alone when the tool does not expose it.'], 1);
	return parsed;

}


function ReadJson(filePath, title, missingMessage = null) { // Reads a JSON file (Models.json or Preferences.json), distinguishing missing file (ENOENT) from permission errors (EACCES/EPERM) and invalid JSON.

	let text;
	try {
		text = fs.readFileSync(filePath, 'utf8');
	} catch (error) {

		if (error.code === 'ENOENT' && missingMessage !== null) Stop('Preferences are missing:', [missingMessage], 1);
		const reason = error.code === 'EACCES' || error.code === 'EPERM'
			? `No permission to read ${filePath} (${error.code}).`
			: `Could not read ${filePath}: ${error.message}`;
		Stop(title, [reason], 1);

	}
	try {
		return JSON.parse(text);
	} catch (error) {
		Stop(title, [`${filePath} is not valid JSON: ${error.message}`], 1);
	}

}


function ProgramInfo(program) { // Reads program metadata from Models.json, supporting both English and Spanish schema keys.
	const data = Programs[program];
	return {
		families: data.Families ?? data.Familias,
		reasonings: data.Reasonings ?? data.Razonamientos,
		reasoningsByFamily: data.ReasoningsByFamily ?? data.RazonamientosPorFamilia,
	};
}


function CheckKeys(value, keys, where) { // Verifies that value is a plain object containing exactly the expected keys: missing or extra keys are errors. Returns whether it is an object so nested checks can continue.

	const isObject = typeof value === 'object' && value !== null && !Array.isArray(value);
	if (!isObject) {
		Errors.push(`${where} must be an object with ${keys.join(', ')}.`);
	} else {

		const missing = keys.filter(key => !(key in value));
		const extra = Object.keys(value).filter(key => !keys.includes(key));
		if (missing.length > 0) Errors.push(`${where} is missing ${missing.join(', ')}.`);
		if (extra.length > 0) Errors.push(`${where} has unexpected ${extra.join(', ')}; only ${keys.join(', ')} are allowed.`);

	}
	return isObject;

}


function CheckModels(models) { // Checks each program section: its four roles, each with a valid family for its program and an accepted reasoning level.

	const isObject = typeof models === 'object' && models !== null && !Array.isArray(models);
	const programs = isObject ? Object.keys(models) : [];
	const names = Object.keys(Programs);
	if (programs.length === 0) Errors.push(
		`Models must contain at least one section, from ${JoinList(names, 'or')}.`);
	for (const program of programs) {

		if (!Object.hasOwn(Programs, program)) {
			Errors.push(
				`Models has unexpected ${program}; only sections for ${JoinList(names, 'and')} are allowed.`);
		} else if (CheckKeys(models[program], Roles, `Models.${program}`)) {
			for (const role of Roles.filter(r => r in models[program])) CheckRole(program, role, models[program][role]);
		}

	}

}


function CheckRole(program, role, value) { // Checks a single role. Reviewers declare their program; Leader and Implementer inherit their section's program.

	const where = `Models.${program}.${role}`;
	const withProgram = RolesWithProgram.includes(role);
	const keys = withProgram ? ['Program', 'Model', 'Reasoning'] : ['Model', 'Reasoning'];
	if (CheckKeys(value, keys, where)) {

		const targetProgram = withProgram ? value.Program : program;
		if (typeof targetProgram !== 'string' || !Object.hasOwn(Programs, targetProgram)) { // Type check rejects arrays coerced to strings; hasOwn rejects inherited Object properties such as toString.
			Errors.push( // Uses JSON.stringify so arrays or stray whitespace are visible in the error.
				`In ${where}, program ${JSON.stringify(targetProgram)} is unknown; it must be ${JoinList(Object.keys(Programs), 'or')}.`);
		} else {
			CheckModel(targetProgram, value.Model, value.Reasoning, where);
		}

	}

}


function CheckModel(program, family, reasoning, where) { // Verifies that the family exists in Models.json for the program and that the reasoning level is accepted for that program or family.

	const { families, reasonings: generalReasonings, reasoningsByFamily } = ProgramInfo(program);
	const validFamily = typeof family === 'string' && Object.hasOwn(families, family);
	if (!validFamily) Errors.push( // Type and hasOwn checks prevent array coercion and inherited property names.
		`In ${where}, model ${JSON.stringify(family)} is not a family of ${program}: it must be ${Object.keys(families).join(', ')}, and its exact version name is defined in Programs/Preferences/Models.json.`);
	const allowed = validFamily && reasoningsByFamily && Object.hasOwn(reasoningsByFamily, family) ? reasoningsByFamily[family] : generalReasonings;
	if (!allowed.includes(reasoning)) Errors.push(
		`In ${where}, reasoning ${JSON.stringify(reasoning)} is not valid for ${validFamily ? `${program} (${family})` : program}: it must be ${allowed.join(', ')}.`);

}


function CheckStops(stops) { // Checks that all four stops are booleans and that ApproveBeforePush is enabled.

	if (CheckKeys(stops, Stops, 'Stops')) {

		for (const stop of Stops.filter(s => s in stops && typeof stops[s] !== 'boolean')) Errors.push(
			`Stops.${stop} must be true to enable it, or false to disable it.`);
		if (stops.ApproveBeforePush === false) Errors.push(
			'The stop before pushing, Stops.ApproveBeforePush, is disabled, and Agentic Work does not allow disabling it: nothing is pushed to GitHub without the Director\'s approval, as it is one of its core pillars. If you truly want to disable it, you must edit this program, Programs/Preferences/Check.mjs.');

	}

}


function CheckMaxRounds(rounds) { // Checks that all six max-round limits are integers >= 1 so no review is accidentally disabled with 0.

	if (CheckKeys(rounds, MaxRounds, 'MaxRounds')) {

		const invalid = MaxRounds.filter(r => r in rounds && !(Number.isInteger(rounds[r]) && rounds[r] >= 1)); // Rejects non-integers or values below 1, such as 0, 2.5, '3', or true.
		for (const reviewer of invalid) Errors.push(
			`MaxRounds.${reviewer} must be an integer of 1 or more, representing the maximum number of review rounds, and got ${JSON.stringify(rounds[reviewer])}.`);

	}

}


function CheckLinesForOwnStage(lines) { // Checks that the threshold for giving a piece its own stage is an integer >= 1.
	if (!(Number.isInteger(lines) && lines >= 1)) Errors.push( // Rejects values like 0, 250.5, '300', or true.
		`LinesForOwnStage must be an integer of 1 or more, representing the line count from which a piece gets its own stage, and got ${JSON.stringify(lines)}.`);
}


function CheckDirectorKnowledge(knowledge) { // Checks that the Director's mastered areas form a list of single-line non-empty strings without extra spaces or duplicates, where [] means none.

	if (!Array.isArray(knowledge)) {

		Errors.push(
			`DirectorKnowledge must be a list of strings with the areas the Director masters, such as ["software"], or [] if none, and got ${JSON.stringify(knowledge)}.`);
		return;

	}
	const seen = new Set(); // Normalized lowercase entries to catch duplicates across casing or composed accents.
	for (const area of knowledge) {

		if (typeof area !== 'string' || area.trim() === '' || area !== area.trim() || /(?! )\s|\p{Cc}| {2,}/u.test(area)) { // Rejects empty strings, newlines, control chars, unusual Unicode spaces, and leading/trailing/repeated spaces.
			Errors.push(
				`Each entry in DirectorKnowledge must be a non-empty single-line string without tabs or extra spaces, and got ${JSON.stringify(area)}.`);
		} else {

			const normalized = area.normalize('NFC').toLocaleLowerCase('en');
			if (seen.has(normalized)) Errors.push(`DirectorKnowledge contains a duplicate area: ${JSON.stringify(area)}.`);
			seen.add(normalized);

		}

	}

}


function CheckSession(model, reasoning) { // Checks that the active session matches what preferences require for the Leader: current version of its family in Models.json and its reasoning if known. Also recognizes Antigravity identifiers with a trailing reasoning suffix, such as gemini-4-neon-high from agy models. Exits with code 2 on mismatch.

	const resolved = ResolveSessionModel(model);
	const title = 'The session does not match preferences:';
	if (resolved === null) {

		const expected = Object.entries(Preferences.Models).map(([name, roles]) => // Leader requirements per configured section so the Director knows what to pick.
			`${Describe(name, roles.Leader)} in ${name}`);
		Stop(title,
			[`Model ${model} is not the current version of any family in Programs/Preferences/Models.json. Pass the full model name, and if it is a newer version, update Models.json. Preferences require the Leader to use ${expected.join(', or ')}.`], 2);

	} else if (resolved.level !== null && reasoning !== undefined && resolved.level !== reasoning) {
		Stop(title,
			[`Identifier ${model} indicates reasoning ${resolved.level}, but --reasoning ${reasoning} was passed.`], 2);
	} else {

		const { program, baseModel, level } = resolved;
		const effectiveReasoning = reasoning ?? level; // A suffixed identifier (such as gemini-4-neon-high) also validates reasoning when --reasoning is omitted.
		const leader = Preferences.Models[program]?.Leader;
		if (leader === undefined) {
			Stop(title,
				[`The session is using ${program}, and ${PreferencesPath} has no section for it. Open a configured program or add its section to preferences.`], 2);
		} else if (ProgramInfo(program).families[leader.Model] !== baseModel ||
			(effectiveReasoning !== null && effectiveReasoning !== undefined && leader.Reasoning !== effectiveReasoning)) {
			const sessionText = effectiveReasoning ? `${baseModel} with ${effectiveReasoning}` : baseModel;
			Stop(title,
				[`The session is ${sessionText}, and preferences require the Leader to use ${Describe(program, leader)}. Change the model or reasoning in ${program}, or update ${PreferencesPath}.`], 2);
		}

	}

}


function CheckSessionProgram(program) { // Verifies that the session's program exists in Models.json and has a section in Preferences.json, for clients that do not expose model or reasoning.

	const title = 'The session does not match preferences:';
	if (!Object.hasOwn(Programs, program)) {
		Stop(title, [`Program ${program} is unknown: it must be ${JoinList(Object.keys(Programs), 'or')}.`], 1);
	} else if (Preferences.Models[program] === undefined) {
		Stop(title,
			[`The session is using ${program}, and ${PreferencesPath} has no section for it. Open a configured program or add its section to preferences.`], 2);
	}

}


function ResolveSessionModel(model) { // Finds the program and base model for an exact identifier (such as gemini-4-neon) or, for Antigravity only, a reasoning-suffixed variant published by agy models (such as gemini-4-neon-high).

	for (const program of Object.keys(Programs)) {

		const { families, reasonings, reasoningsByFamily } = ProgramInfo(program);
		for (const [family, baseName] of Object.entries(families)) {

			if (model === baseName) return { program, baseModel: baseName, level: null };
			if (program === 'Antigravity') {

				const levels = reasoningsByFamily?.[family] ?? reasonings;
				for (const level of levels) {
					if (model === `${baseName}-${level}`) return { program, baseModel: baseName, level };
				}

			}

		}

	}
	return null;

}


function Summary() { // Short summary of active preferences so the calling skill has them at hand without re-reading the file.

	const lines = ['Preferences are valid.'];
	const version = ReadPackageVersion();
	if (version !== null) lines.push(`Package version: ${version}.`);
	lines.push(`Preferences: ${PreferencesPath}.`);
	if (Args.model !== undefined) {

		const resolved = ResolveSessionModel(Args.model);
		const confirmedReasoning = Args.reasoning ?? resolved?.level ?? null;
		if (confirmedReasoning !== null) {
			lines.push(`The session, ${Args.model} with ${confirmedReasoning}, matches what is required for the Leader.`);
		} else {
			lines.push(`The session, ${Args.model}, matches the Leader's model (session reasoning was not available).`);
		}

	}
	for (const [program, roles] of Object.entries(Preferences.Models)) {

		const { Leader: leader, Implementer: implementer, StageReviewer: stageReviewer, PrincipalReviewer: principalReviewer } = roles;
		const origin = r => r.Program === program ? 'from the same program' : `from ${r.Program}`; // A reviewer from the same program is not an external reviewer.
		lines.push(
			`With ${program}: Leader uses ${Describe(program, leader)}, Implementer uses ${Describe(program, implementer)}, Stage Reviewer is ${origin(stageReviewer)} and uses ${Describe(stageReviewer.Program, stageReviewer)}, and Principal Reviewer is ${origin(principalReviewer)} and uses ${Describe(principalReviewer.Program, principalReviewer)}.`);

	}
	const enabled = Stops.filter(stop => Preferences.Stops[stop]);
	const disabled = Stops.filter(stop => !Preferences.Stops[stop]);
	lines.push(`Enabled stops: ${enabled.join(', ')}. Disabled: ${disabled.length > 0 ? disabled.join(', ') : 'none'}.`);
	lines.push(
		`Reviewer max rounds: ${MaxRounds.map(reviewer => `${reviewer} ${Preferences.MaxRounds[reviewer]}`).join(', ')}.`);
	lines.push(`Twin tests: ${Preferences.TwinTests ? 'enabled' : 'disabled'}.`);
	lines.push(
		`Lines for own stage: a piece of a step gets its own stage starting around ${Preferences.LinesForOwnStage} lines.`);
	lines.push(`Design MCP suggestion: ${Preferences.SuggestDesignMcp ? 'enabled' : 'disabled'}.`);
	const areas = Preferences.DirectorKnowledge.length > 0 ? Preferences.DirectorKnowledge.join(', ') : 'none'; // Lists configured areas or 'none' when empty.
	lines.push(`Director knowledge: ${areas}.`);
	lines.push(
		'Note: reasoning is checked per program, except for families that restrict their levels in Models.json (such as carbon in Antigravity). If another model does not support that level, its program may fall back to a lower one.');
	return lines.join('\n');

}


function Describe(program, role) { // Formats a role's family with its current exact version name and reasoning, such as opus (claude-opus-5-5) with xhigh.
	return `${role.Model} (${ProgramInfo(program).families[role.Model]}) with ${role.Reasoning}`;
}


function ReadPackageVersion() { // Returns the version from plugin.json when Check.mjs runs inside the skill package, or null in integrated mode.

	const manifest = path.join(Root, 'plugin.json');
	if (!fs.existsSync(manifest)) return null;
	try {
		const data = JSON.parse(fs.readFileSync(manifest, 'utf8'));
		return typeof data?.version === 'string' ? data.version : null;
	} catch {
		return null;
	}

}


function JoinList(items, conjunction) { // Joins a list in natural English, such as "Claude, Codex or Antigravity".
	return items.length <= 1 ? (items[0] ?? '') : `${items.slice(0, -1).join(', ')} ${conjunction} ${items.at(-1)}`;
}


function Stop(title, errors, code) { // Fails loudly: prints all errors and exits with code 1 (invalid preferences) or 2 (session mismatch).
	console.error([title, ...errors.map(error => `- ${error}`)].join('\n'));
	process.exit(code);
}

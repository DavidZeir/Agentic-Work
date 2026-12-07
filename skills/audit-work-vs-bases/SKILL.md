---
name: audit-work-vs-bases
description: Audits the full project output (code, design, documents, or other work) against the current specifications across all its bases. Fixes in a loop only unambiguous mechanical flaws that do not alter decisions, reports what works differently, what is missing, and what the bases do not describe, and suggests what is leftover. Use once the project has grown to verify that the bases remain the source of truth.
argument-hint: "[topic, step, or folder to audit, optional]"
disable-model-invocation: true
---

> **Agentic Work Core:** If you have not loaded the core in this session yet (or you are resuming after compaction), read `../agentic-work/SKILL.md` relative to this `SKILL.md` folder first. Resolve relative paths to package resources (`../../Common/...`, `../../Programs/...`, `../../Templates/...`, `../...`, `./...`) relative to the package file that contains them (project paths like `Bases/`, `Files/`, and `Temp/` always start from the project root), and invoke every `Programs/*.mjs` by its absolute path in quotes from the project root.

# Audit Work vs. Bases

Compare the current project output (code, design, documents, or other work) against all documents in `Bases`, starting from `Index.md`. For this comparison, ignore only `Proposed Ideas.md`, `Approved Ideas.md`, `Discarded Ideas.md`, `Completed Steps.md`, and `Completed Tasks.md`, including those of subprojects. Read `Pending Steps.md` only to avoid flagging what has not been built yet: what the bases specify for a pending step is not a difference, even if it does not exist yet or currently differs. The exception is a step that has already been executed and is only waiting for a person to confirm a criterion: its output is already built, so it is compared. If its marks do not make clear whether it has been executed, ask the Director. If the scope is a specific step, use its entry in `Pending Steps.md` or `Completed Steps.md` only to know which specification to check.

- What the bases specify and the output does not satisfy or does differently.
- What the output does that the bases do not describe, when it involves business logic, structure, or architecture.
- UI or visual assets that drift from `Design.md`, if the bases have one, such as a color, font, or copy in a different tone. If you need to see how a page looks, open it in a browser.
- Leftover material: anything that violates the "Delete what is no longer used" rule in `AGENTS.md` (unused, redundant, commented-out, or "just in case" code or material), and anything the bases no longer ask for, such as remnants of a discarded or replaced idea.

Scope: $ARGUMENTS

If nothing was provided, review the entire project. If a topic, step, or folder was provided, review that and whatever it depends on from the rest.

## Rules

- The bases live in the `Bases` folder at the project root. If it does not exist, stop and tell the Director.
- Before reading the bases, check their references as described in "Check references" in `../../Common/Bases Management.md`.
- If the bases have subprojects, compare the work against their folders too and report as a difference if a subproject follows something in its folder that contradicts the parent bases.
- If the project is too large to review in one pass, review it in parts following the folder map in `AGENTS.md`, and state which parts you reviewed.
- Do not decide which side is right: report the difference. That decision belongs to the Director.
- Do not be overly pedantic: bases do not describe every implementation detail, and what a good implementer would decide on their own is not a difference.
- **Automatic fixes for mechanical issues only:** You may fix in a loop (up to 5 rounds, re-running "Check references" and checking touched sections on each round) only unambiguous mechanical flaws that do not alter any project decision, such as broken references whose correct target is obvious or clear typos in `Bases`. Never edit real differences between the work and the bases on your own, and never delete questionable code or material: report all of those for the Director to decide.

## What to Deliver

Concise and concrete, most important first. Do not mention what already matches.

1. **Mechanical fixes applied**, if any: What was fixed and in which documents (left unstaged for the Director to review).
2. **Unresolved broken references**, if the checker found any without an unambiguous target, as reported by the checker.
3. **Differences**, each in one or two lines: state what is missing, what works differently, or what the work does that the bases do not describe, with the corresponding document, section, and file.
4. **Cleanup suggestions**, listing leftover items. Each in one line: the file and why it is leftover.
5. **Questions**, whenever it is unclear what the bases meant.

Afterward, the Director decides each difference one by one: first with `/include-idea` and, if the work needs to be fixed, next with `/do-change`. Accepted cleanup suggestions are removed with `/do-change`.

---
name: audit-bases
description: Audits all project bases cold, as an implementer who only has those documents, fixes in a loop only unambiguous mechanical flaws that do not alter decisions, and reports incomplete or contradictory specifications, flawed architecture, and inadvisable technologies. Use before running a pending step or as a structural review.
argument-hint: "[topic or step to audit, optional]"
disable-model-invocation: true
---

> **Agentic Work Core:** If you have not loaded the core in this session yet (or you are resuming after compaction), read `../agentic-work/SKILL.md` relative to this `SKILL.md` folder first. Resolve relative paths to package resources (`../../Common/...`, `../../Programs/...`, `../../Templates/...`, `../...`, `./...`) relative to the package file that contains them (project paths like `Bases/`, `Files/`, and `Temp/` always start from the project root), and invoke every `Programs/*.mjs` by its absolute path in quotes from the project root.

# Audit the Bases

You are going to implement this system from scratch and you only have the documents in the `Bases` folder at the project root (start with its `Index.md`). Review those bases and look for issues such as:

- Incomplete or contradictory business logic specifications.
- Inefficient, flawed, or overly complex architecture.
- Inadvisable technology choices.
- Current practices ignored by the design that would change something in the bases, such as how agents are measured, monitored, and bounded. If the scope touches architecture or technologies, research them on the web and cite your sources. Do not bring in trends that add complexity without solving anything for this system.

Scope: $ARGUMENTS

If nothing was provided, perform a general review of the bases. If a topic or step was provided, review that and whatever it depends on from the other documents.

## Rules

- Before reading the bases, check their references as described in "Check references" in `../../Common/Bases Management.md`.
- Do not assume anything: whatever you would have to guess because the documents do not say it, turn into a question.
- Do not be overly pedantic. The specification does not need to describe every tiny detail. What a good implementer would decide on their own is not a gap.
- These also count as contradictions: an idea already discarded in `Discarded Ideas.md` that still appears in another document, a concept given a different name than in `Glossary.md`, and anything in a subproject that contradicts the parent bases.
- If the bases have subprojects, review their folders alongside the parent bases.
- Check whether any decision in the bases contradicts an idea in `Approved Ideas.md`. Also flag if a reference is missing in its owner document or if a reference points to an idea that already left `Approved Ideas.md`.
- Do not read `Proposed Ideas.md` during the review.
- **Automatic fixes for mechanical issues only:** You may fix in a loop (up to 5 rounds, re-running "Check references" and re-checking touched sections on each round) only unambiguous mechanical flaws that do not alter any project decision, such as broken references whose correct target is obvious, clear typos, terms written differently from the Glossary without changing meaning, or stale references to ideas that already left `Approved Ideas.md`. Never edit or resolve on your own substantive contradictions, business logic gaps, architecture or technology changes, or any ambiguous case: report all of those for the Director to decide.

## What to Deliver

Concise and concrete, with the document and section for each point, most important first. Do not mention what is already fine.

1. **Mechanical fixes applied**, if any: What was fixed and in which documents (left unstaged for the Director to review).
2. **Unresolved broken references**, if the checker found any without an unambiguous target, as reported by the checker.
3. **Issues**, grouped by type (business logic, architecture, technologies, and current practices). Each in one or two lines: what is wrong, why, and what you would do instead.
4. **Questions** to finish closing the specification, starting with those that would change business logic or architecture.

Afterward, resolve the questions with the Director. When they ask you to include an answer, do it with the `include-idea` skill.

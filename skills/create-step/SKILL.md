---
name: create-step
description: Converts approved ideas whose turn has come into steps in Pending Steps, with their acceptance criteria, and proposes which other approved ideas and pending one-off tasks belong in the same step. If invoked without arguments, reviews the state of the project and bases and proposes the next step by grouping related approved ideas and tasks. Moves ideas to their owner documents and removes included tasks from Pending Tasks. Also fixes a step that does not meet the definition of a Step, or adds a fitting idea to an existing step. Use when the Director wants to turn an approved idea into a step, ask for a next-step proposal, plan several steps at once, or fix a pending step.
argument-hint: "[the approved idea, the step to fix, or empty to propose]"
disable-model-invocation: true
---

> **Agentic Work Core:** If you have not loaded the core in this session yet (or you are resuming after compaction), read `../agentic-work/SKILL.md` relative to this `SKILL.md` folder first. Resolve relative paths to package resources (`../../Common/...`, `../../Programs/...`, `../../Templates/...`, `../...`, `./...`) relative to the package file that contains them (project paths like `Bases/`, `Files/`, and `Temp/` always start from the project root), and invoke every `Programs/*.mjs` by its absolute path in quotes from the project root.

# Create a Step

Idea: $ARGUMENTS

If nothing was provided, review the current state of the project and its bases (`Index.md`, `Approved Ideas.md`, `Pending Tasks.md`, `Pending Steps.md`, and `Completed Steps.md`) and propose the most suitable next step (or a couple of options), grouping related approved ideas and one-off tasks that work best together and explaining why it is up next. Once the Director picks or adjusts the proposal, follow this same workflow from step 3.

The full lifecycle of a step is: `/include-idea` approves the idea, this skill turns it into a step when its turn comes, and `/do-step` executes it. Anything small that does not fit with anything else does not need a step and goes straight from the idea to execution.

One idea can produce several steps at once, such as a project plan. This skill also fixes a pending step that does not meet the Glossary definition of "Step" (for example when `/do-step` stops for that reason), or adds a fitting idea to an existing step (as `/include-idea` may propose).

## 1. Read Before Writing

- Read `Index.md` in `Bases`, the idea in `Approved Ideas.md` with its specification, and what its owner document says about it. Also read `Pending Steps.md` to know where it fits in the queue, and `Completed Steps.md` to continue its numbering.
- If fixing a step, read that step and its owner document.
- What becomes a step must be an approved idea, and what gets added to a step must be an approved idea or a one-off task from `Pending Tasks.md`. If it is not, stop: it must go through `/include-idea` first.
- If the idea belongs to a subproject, its steps go in that subproject's `Pending Steps.md` using its letter, such as A1. If those files do not exist yet, create them from the templates in `../../Templates/Bases/`.

## 2. Group What Belongs Together

Review all approved ideas and pending one-off tasks, and propose those that should be done in the same step and fit in one work session because they touch the same area or work better together (such as fixing a pending bug in a form the step already modifies, so it is tested once). Give the reason for each. The Director decides which ones go in. A recurring task never enters a step. Only group items from the same area, such as software, because each step belongs to a single area.

## 3. Write the Step

Write each step in the format defined in `Pending Steps.md`:

- **What gets built:** What the step delivers in one or two sentences, plus a reference to the owner document section of each idea it includes, without repeating the specification. Included tasks are written here in full, because they leave `Pending Tasks.md` and have no owner document, and each task has its criterion under "Done when". If the step's area is not obvious (such as in a project with both software and design), state the area here, because `/do-step` follows one area's instructions at a time.
- **Done when:** Its acceptance criteria, one per line, each with a condition and an outcome, such as "When [condition], [outcome]". They cover what the specification requires, and nothing more. Every criterion must be checkable: by a program (such as the tests run by the Verifier in software), by AI (such as reading a document), or by a person when neither a program nor AI can check it (such as something happening in a warehouse). In that case, the criterion states who confirms it, such as "Confirmed by Ruben", and if no one is named, the Director confirms it.
- **To be decided:** Decisions that remain to be made before writing the plan, if any.
- **Why here:** Why it belongs in this position in the queue.

A step does not repeat the specification: it states which pieces it combines, which owner document holds each one, and how they connect. If several steps share a scope limit or closing condition worth explaining, a single paragraph at the top of `Pending Steps.md` is enough.

Check that every step meets the Glossary definition of "Step". If it does not (for example, it mixes a design and a report), propose how to split it into multiple steps, each with its own criteria.

## 4. Approval

Show the Director the steps and their criteria before writing them to the bases. They approve them or request changes. No step enters the queue without their approval, because its criteria are the step's contract: the plan is reviewed against them, acceptance tests are written from them, and completion is judged by them.

## 5. Write to the Bases

- Add the steps to `Pending Steps.md` in their place in the queue, using the numbers following `Completed Steps.md` without repeating any. If an idea is urgent and affects all steps, it goes first.
- Move each included idea to its owner document, as described in "When an idea leaves Approved Ideas" in `../../Common/Ideas Management.md`. If only the part whose turn has come entered the step, move only that part, as described in that same section.
- Remove the included tasks from `Pending Tasks.md`, because they are now part of the step.

When fixing a step, change only what is needed, remove the completion mark from any criterion that changes so it is checked again, and update any references pointing to the step.

Anything removed from a step during a fix that does not move to another step returns to its list: a task returns to `Pending Tasks.md`, and an idea returns to `Approved Ideas.md` with its priority. If the idea had already been moved, replace the removed part's specification in its owner document with a reference again.

Anything the Director no longer wants does not return to its list: an idea is discarded as described in "Discard an idea" in `../../Common/Ideas Management.md`, and a task is simply removed from the step.

## 6. Close

1. Compare each original approved idea with what you wrote in its owner document and in `Pending Steps.md`. Make sure you preserved everything the Director approved, that the acceptance criteria cover each step's share of the work, and that any parts still waiting for a turn remain in `Approved Ideas.md`. Restore any missing information.
2. Check the bases' references as described in "Check references" in `../../Common/Bases Management.md`.
3. Summarize in a few lines which steps are now in the queue, in what order, which ideas and tasks each one combines, and in which files.

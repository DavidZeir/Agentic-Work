---
name: clean-tests
description: Cleans up tests using two lists (never delete and always delete), decides the rest, marks fixed-bug regression tests, and organizes remaining tests by tier and topic. Invoked by the Director across the whole project, followed by the Leader at the end of a step, and by the session at the end of a change.
disable-model-invocation: true
---

> **Agentic Work Core:** If you have not loaded the core in this session yet (or you are resuming after compaction), read `../agentic-work/SKILL.md` relative to this `SKILL.md` folder first. Resolve relative paths to package resources (`../../Common/...`, `../../Programs/...`, `../../Templates/...`, `../...`, `./...`) relative to the package file that contains them (project paths like `Bases/`, `Files/`, and `Temp/` always start from the project root), and invoke every `Programs/*.mjs` by its absolute path in quotes from the project root.

# Clean Up Tests

If invoked by the Director, go through all tests in the project. If following this skill from `/do-step` or `/do-change`, go through all tests added or modified by the step or change: in a step, according to `git diff` against the main branch; in a change, unstaged and new test files. In both cases, review all test types: acceptance tests, tests written by Implementers, and so on.

## 1. Before Starting

If invoked by the Director, check that the folder is on the main branch with no uncommitted changes, so your cleanup changes end up isolated. If not, stop and let them know. If everything is clean, ask them not to use this folder while you work.

## 2. The Cleanup

Decide each test using these two lists. If a test appears on both lists, keep it.

- **Never delete:**
  - One test per acceptance criterion, so none is left untested.
  - One test per business rule.
  - All security tests, which verify that no one can enter without being who they claim, view or change what is not theirs, forge data, bypass a limit, or extract what must stay hidden.
  - One end-to-end happy-path test for each feature.
- **Always delete:**
  - **Redundant tests:** Those that check the exact same thing as another test that stays.
  - **Tests coupled to internal implementation:** Those that check how code does its work (such as which internal functions were called) rather than what it does, because they break on refactors that do not change the outcome.
  - **Tests that no longer test anything:** Those covering behavior that no longer exists in the code.

**The gray zone:** You decide on tests that fall outside both lists, keeping those whose protection outweighs their cost. A test protects more when the bug only it catches is more likely and more severe; it costs more when it runs slower or breaks on changes that do not alter behavior.

**Fixed-bug regression tests:** Tests that only catch a previously fixed bug (and do not protect a business rule or security rule) are not deleted: they stay in their topic's folder and file, and their name starts with "Fixed bug:" so the Light Verifier skips them and the Full Verifier runs them. If they instead protect a business or security rule, keep them as normal tests without that prefix. The code for each fix carries a comment describing the fix and the bug it prevents, naming the test that guards it, as a warning for anyone changing it later. If that comment is missing, add it.

Also delete any helper files and helper functions left unused.

Next, organize the remaining tests:

- **By tier:** Each test goes inside `tests/` in its tier folder: `ui/` if it opens a browser or desktop app, `heavy/` if (including setup such as a simulated database) it consistently takes more than 0.3 seconds on a development machine, and `light/` for the rest. Acceptance tests go in the `acceptance/` subfolder of their tier, such as `tests/ui/acceptance/`.
- **By topic:** Within its tier, each test goes in its topic's file. A topic can have one file in `light/` and another in `heavy/`.

If invoked by the Director across the whole project and, after deleting excess tests, marking fixed-bug tests, and moving heavy tests to `heavy/`, the Light Verifier still warns that its time limit is exceeded, move the slowest remaining tests (such as those touching disk, spawning external processes, or doing expensive setup) to `heavy/` until the warning disappears. If all remaining tests are already fast and the total time comes purely from volume, report it in the summary for the Director to decide. When cleaning only the tests of a step or change, do not move a test that is already in `heavy/` back to `light/`.

Only delete and move tests, and add or remove the fixed-bug prefix: do not write new tests or rewrite the ones that stay. When moving a test, move its setup and imports with it without changing what it checks. Do not raise time limits or touch the Verifier. In project source code, touch only the warning comments for fixed-bug regressions.

## 3. When Done

Run the Full Verifier. If it fails because of the cleanup (such as a broken import or setup that did not move with its test), fix that or undo the change that caused it, and run it again. If it fails for another reason, do not fix it, because that failure is not from cleanup: if invoked by the Director, tell them; if coming from a step or change, return to that skill, which handles it like any other Verifier failure.

Next, write the report:

- How many tests you deleted for each reason under "Always delete".
- How many tests you marked as fixed-bug regression tests.
- The tests you deleted from the gray zone, each with a one-line reason.
- The warning comments you added, and where.
- How many tests changed tier.
- The execution time of light tests before and after, when cleaning the whole project.
- The lines of test code before and after.

If invoked by the Director, show them the report and save it as `History/YYYY-MM-DD Clean Tests/Summary.md` with today's date. If coming from a step or change, include only the brief version in its summary (one or two lines with totals and lines before/after, detailing only the deleted gray-zone tests with their reasons), and continue as directed by that skill.

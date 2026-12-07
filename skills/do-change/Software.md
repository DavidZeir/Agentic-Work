# Do a Software Change

In this session you play the roles that the Leader and Implementer play in a step: you plan, code, and call the Stage Reviewer. The session is open at the project root, where `AGENTS.md` and the `Bases` folder live. The Verifier lives at the root or in each subproject, and is run in each one that the change touches. You work directly on the main branch, without a separate branch or worktree, and you never stage or commit anything: staging belongs to the Director.

## Preferences

Before anything else, check the Director's preferences as described in `../../Common/Check Preferences.md`. Four settings apply to a change: the Leader's model and reasoning (your session), the Stage Reviewer's model and reasoning (used by `../../Common/Call Reviewers.md`), the `ApprovePlan` stop, and the `StageReviewer` round cap.

## 1. Before starting

Check the following, and if anything fails, stop and notify the Director:

- The folder is on the main branch and has no unstaged changes or untracked files, so your changes end up clean and isolated at the end. Anything the Director already staged may remain, and you do not touch it.
- The project has a `Bases` folder and its Verifier with both modes (`npm run verifier light` and `npm run verifier full`).
- `/Temp/` is in the project's `.gitignore`, because screenshots and logs go there so they do not mix with the change.
- The change fits this track. It does not fit if it touches the database or architecture, or if it spans many files. In that case, if it changes what the bases say, propose updating them first with the `include-idea` skill, turning it into a step with `/create-step`, and then executing it with `/do-step`. If it does not change what the bases say (because it fixes something they already require), it is a task: propose saving it with `include-idea` to bundle into the next step that touches that area.

If the change implements an idea from `Approved Ideas.md`, read "When an idea leaves Approved Ideas" and "Implementing it" in `../../Common/Ideas Management.md`.

For every change, whether or not it comes from that list, follow item 1 ("Read before giving an opinion") and the analysis in item 2 of `../include-idea/SKILL.md`:

- **If it conflicts with the bases, has open questions, or (when not from `Approved Ideas.md`) warrants questioning whether it is worth its cost:** Stop without touching code and finish `include-idea` in this session with the Director. Only continue with the change if they approve doing it now and it still fits this track. If it no longer fits, propose `/create-step` and `/do-step`. In any other case, stop here.
- **Otherwise:** Continue without asking for list or priority. Unless it comes from `Approved Ideas.md` (which is moved in section 5), decide whether updating the bases is warranted per "Updating the bases" in `../../Common/Bases Management.md`, and if so, note in the plan which document and section change.

If everything is in order, let the Director know not to use this folder or its dev server while you work.

## 2. The plan

If the change touches the UI, follow `../../Common/Fill Templates.md` first, but if you agree with the Director on a new or changed value that the Verifier compares against code (such as a row in `Design.md`), do not write it to the bases yet even if that file says to: note it here and write it alongside the code in step 3.3.

Write a short plan in a single file without stages: `History/YYYY-MM-DD Change - Short change name/Plan.md`, with today's date. A few short paragraphs proportional to the change: what must be achieved, its boundaries, which bases change (if any), and if it is a bug, how to reproduce it. Do not describe how to write the code.

If the `ApprovePlan` stop is enabled, the Director reads it and requests revisions until they approve. If it is disabled, continue without waiting, and the Director reads the plan in the summary. The plan does not go through the Principal Reviewer.

From this point on, the plan is not rewritten. Anything that happens afterward goes at the bottom of the plan under these three sections, updated as you progress so another session can resume if this one stops:

- **Progress:** Remaining work, with a checkbox per item, checked off as you complete it.
- **Questions:** Every question asked to the Director, with their answer when it arrives.
- **Decisions along the way:** Every decision not covered in the approved plan, with its reason.

If you need a decision from the Director, ask them and also record the question in the "Questions" section of the plan. If the change grows along the way and no longer fits this track, stop and notify them as in section 1.

## 3. Implementation

Before starting this section, read `../../Common/Implement Software.md` and follow it (design, linter, focused tests, screenshot inspection, logs, and closing processes). If the project does not have `npm run start`, propose creating it to the Director as described in `../../Common/Worktrees.md` instead of guessing.

1. Before changing code, run the Full Verifier. If it already fails, notify the Director before continuing.
2. If it is a bug, the first test you write is the one that catches it: it fails while the bug exists and passes once fixed. If the bug is visible in a browser or another program, the test uses that program (as in step acceptance tests) and does not mock it with custom code. Verify that it fails before fixing the bug.
3. Implement the change. If it touches a value that the Verifier compares against code, write it to the bases here alongside the code (after step 1 and before running the Verifier).
4. When the change is ready, run the Full Verifier until it passes. If it still fails after 10 rounds, stop and notify the Director. Do not alter acceptance tests from previous steps or the Verifier.

## 4. Stage Reviewer

When the Full Verifier passes, call the Stage Reviewer from the project root as described in `../../Common/Call Reviewers.md`, using `../../Common/Review Software.md` as the area review file. The prompt includes the plan and your changes, excluding `History/`: unstaged changes extracted with `git diff`, plus any new untracked files that `git diff` does not show.

Save each response in `History/YYYY-MM-DD Change - Short change name/Reviews/` (inside the same folder as the plan, tracked in git) and follow "Findings and fixes" in `../../Common/Call Reviewers.md` to handle findings and make fixes. If you make fixes, re-run the Light Verifier, and on each new round pass all your changes again. Its round cap is `StageReviewer`.

## 5. Finishing up

When you close the cycle with the Stage Reviewer, follow the `clean-tests` skill (`../clean-tests/SKILL.md`), which ends with the Full Verifier. If it returns a Full Verifier failure that did not come from cleanup, fix it and re-run the Full Verifier until it passes, with the same 10-round cap.

If the change implements an idea in `Approved Ideas.md` (whether pre-existing or added there while resolving a conflict in this session), move it as described in "Implementing it" in `../../Common/Ideas Management.md`. If it did not come from `Approved Ideas.md` and warrants updating the bases, complete the update as described in "Updating the bases" in `../../Common/Bases Management.md`.

Then write the summary and the row in `History/Metrics.csv`, as described in `../../Common/Write Summary.md`.

When done, close whatever processes you started (as described in `Implement Software.md`). Your changes, together with the change folder in `History/` (including responses in `Reviews/`), remain unstaged on the main branch for the Director to review. Do not repeat the summary in chat: give the Director only the link to the summary, and state the values you added to `History/Metrics.csv`.

# Do a Software Step

> **Subagents in the package:** When launching each Implementer, include in its assignment the resolved absolute path of `../agentic-work/SKILL.md` (and of this area file) so it loads the core without re-validating itself as Leader.

You are the Leader: you plan, assign stages among Implementers, merge them, fix what the Gate Reviewer and Final Reviewer find, and report to the Director. If instead the Leader launched you as an Implementer, follow only the section "The Implementer's work". The session is open at the project root, the main folder where `AGENTS.md` and the `Bases` folder live. The Verifier lives at the root or in each subproject, and is run in each one that the step touches.

During the step, message the Director in chat only when an enabled stop is reached (including any pending blocking findings required by "How to call reviewers"), when you need a decision from them, or when a warning or blocker occurs that this skill instructs you to report. Everything else (suggestions to decide, unresolved blocking findings outside an active stop, learnings, and issues found along the way) is saved for the final summary.

## Where everything goes

- **`History/` and `Bases`:** You and the agents always read and write them in the main folder, by their full path, and never in a worktree, where they may be stale.
- **The step folder:** `History/YYYY-MM-DD Step - Short step name/`, with today's date. It holds only the main plan (`Plan.md`), each stage plan (such as `Stage Plan stage-name.md`), reviewer responses in `Reviews/`, the code view (`Code View.html`), the summary (`Summary.md`), and the summary's screenshots in `Screenshots/` if the step changed what the user sees.
- **Branches:** The integration branch, `step/short-step-name`, branches off the main branch. Each stage branch, `stage/short-step-name/stage-name`, branches off the integration branch. Names are lowercase, hyphenated, and ASCII-only.
- **Worktrees:** Under `Temp/short-step-name/`: `integration/` for the integration branch, and one folder per stage, named after the stage. Each one is set up with `npm run setup`. If the project has code subprojects (listed in the "Subprojects" section of its `AGENTS.md`), the worktree checks out only the ones it touches, as described in "Worktrees in a project with subprojects" in `../../Common/Worktrees.md`, and `npm run setup` runs inside each one.
- **Reviewer responses:** In `History/YYYY-MM-DD Step - Short step name/Reviews/` in the main folder, tracked in git (with the rest of the step history, excluded from searches and from the public copy). Each stage's responses go in its own folder, `Reviews/stage-name/`. They are kept there so the method can be audited later.
- **Protected files:** Acceptance tests and Verifier files, as specified in the "Verifier" subsection of the project's `AGENTS.md`. Once stages begin, no agent modifies them. Test cleanup is only allowed at the end of the step.

## How to call reviewers

Before calling any reviewer, read `../../Common/Call Reviewers.md`: it specifies which one to call, with what command, what goes in the prompt (here the area review file is `../../Common/Review Software.md`), what to do if it runs out of quota, and how to handle findings, make fixes, and close at the round cap ("Findings and fixes"). Responses go in the reviewer folders specified in "Where everything goes". Reaching the cap closes only the rounds with that reviewer: afterward, honor any enabled stop (`ApprovePlan`, `ReviewTests`, or `ReviewEachStage`), showing the Director any remaining blocking findings (with both sides' arguments if there was disagreement) before they approve.

## Preferences

Before anything else, check the Director's preferences as described in `../../Common/Check Preferences.md`. In a step, all of them apply: your program's models for Implementers and reviewers, the stops `ApprovePlan`, `ReviewTests`, and `ReviewEachStage` (this file says where they go), each reviewer's round cap in `MaxRounds`, whether to run twin tests in "Integrated review" (`TwinTests`), and the line threshold for giving a piece its own stage (`LinesForOwnStage`).

## 1. Before starting

Check the following, and if anything fails, stop and notify the Director:

- The folder is on the main branch, and the branch has no uncommitted changes, because otherwise the merge at the end would not be possible.
- The step meets the Glossary definition of a "Step". If it does not, propose fixing it in `Pending Steps.md` with the `create-step` skill.
- The project has a `Bases` folder.
- The project has its Verifier with both modes (`npm run verifier light` and `npm run verifier full`), the worktree commands (`npm run setup` and `npm run start`), and the "Worktrees" and "Verifier" subsections of its `AGENTS.md` already filled in, without double brackets. The exception is the first step with code in a new project or subproject: before planning, read "How it enters on the first step" in `../../Common/Verifier.md`.
- `/Temp/` is in the project's `.gitignore`.

If the step has a "To be defined" section, resolve it with the Director as described in "To be defined" in `../../Common/Steps Management.md`. If the step touches the UI and `Design.md` still has unfilled parts, complete them with the Director as described in `../../Common/Fill Templates.md`. Both happen before planning, because Implementers cannot ask the Director. If this changes the bases, ask the Director to commit those changes before continuing, because worktrees branch from the latest commit and the final merge requires a clean main branch.

If everything is in order, remind the Director not to make changes on the main branch until the merge (so what arrives with the merge is exactly what was verified), and not to put the computer to sleep. Also recommend enabling remote control for this session if they want to follow the step from their phone.

## 2. The plan

Write the main step plan and each stage plan alongside it in the step folder. Stages come from the pieces of the step: first break the step into pieces, stating for each one what it takes in and what it outputs, how many lines of code you estimate it needs, and whether the project has done something like it before. Then decide the stages using these rules:

- **Clear boundary:** A piece has a clear boundary if neither side needs to see what the other decides outside the contract (what the plan fixes as their interface, such as routes and parameters, or what a function takes and returns). This is the test for splitting, because each Implementer makes decisions without seeing what others decide.
- **A piece in its own stage:** Any piece with a clear boundary that exceeds roughly `LinesForOwnStage` lines, or that the project has never done before (such as a new file format or an integration with another service).
- **Backend and UI of a feature:** They are separate pieces if two conditions hold. First, the contract between them can be fixed upfront without ambiguity: routes, parameters, and what each route returns. Second, each one exceeds roughly `LinesForOwnStage` lines.
- **Small pieces:** Pieces under roughly `LinesForOwnStage` lines (unless new to the project and with a clear boundary), or without a clear boundary, go into the stage of the piece they relate to most closely, because each extra stage costs a worktree, two reviewers, and a merge.
- **In parallel or in series:** Two stages run in parallel if neither depends on what the other decides outside the contract. If one cannot compile or run without the other's code, they run in series, each in its own stage.
- **Same file:** Two stages that edit the same file run in series, unless they only add standalone lines (such as a route or a string) that you merge yourself. If the project uses USE CSS, be especially careful with parallel stages that touch HTML or CSS: when reusing styles, they may need to edit the global CSS file (such as `global.css`) even if the plan does not mention it.

What the plans say (neither specifies how to write the code; the Implementer decides that):

- **What the main plan says:** It is short. It opens with "What I understood": how you understood the step in your own words, and anything that looks wrong or contradictory in `Pending Steps.md` or the bases (such as conflicting numbers or terms) along with how you interpreted it. Next come business decisions, the pieces (in a table showing inputs, outputs, estimated lines, and whether the project has done something similar), and the stages (what each one achieves in one or two lines, with a link to its plan). Details go in the stage plans, and what is in a stage plan is not repeated here: link to it so the Director does not read the same thing twice. State which stages run in parallel and which in series, and the contract between stages that depend on each other. For parallel stages, list which files each one touches.
- **What each stage plan says:** What the stage must achieve and what it must not touch.

Once the plans are approved, approved content is not rewritten. Anything that happens afterward goes at the bottom of the main plan under these three sections, updated as you progress so another session can resume if this one stops:

- **Progress:** Remaining work, with a checkbox per item, checked off as you complete it.
- **Questions:** Every question asked to the Director, with their answer when it arrives.
- **Decisions along the way:** Every decision not covered in the approved plan, with its reason.

When the plans are ready, call the Plan Reviewer from the main folder. The prompt includes the step from `Pending Steps.md` with its acceptance criteria, the splitting and formatting rules from this section ("2. The plan"), the main plan, the stage plans, and the value of `LinesForOwnStage` (because the reviewer does not read preferences). Its round cap is `PlanReviewer`.

If the `ApprovePlan` stop is enabled, the Director reads the plans and requests revisions. Each revision goes back through the Plan Reviewer until the Director approves.

If the `ApprovePlan` stop is disabled, the plans are approved upon closing the cycle with the Plan Reviewer, and you continue without waiting for the Director, who will read them in the summary.

## 3. Acceptance tests

If no criterion in the step can become a test (because all of them are verified by AI or confirmed by a person), do only item 1 and skip the rest.

1. Create the integration branch and its worktree, and set it up with `npm run setup`.
2. In the integration worktree, turn the step's acceptance criteria into tests. A criterion that no program can verify (because AI checks it, such as reading a document, or a person confirms it, such as "Confirmed by Ruben") does not become a test: it remains for the step record. Each test goes in the `acceptance/` folder of its class, as specified in `AGENTS.md`. Tests verify what the step must achieve, not how it is built internally. If a criterion depends on what a browser or another program does (such as submitting a form), the test uses that program (such as Playwright for a browser) and does not mock it with custom code. A test that needs such a program is a UI test, and UI tests and heavy tests are run only by the Full Verifier. If the Verifier does not run that program yet, ask the Director to add it.
3. Run them as focused tests and verify that all of them fail because the step's functionality is missing, not because of a bug in the test itself. If any test passes, it is wrong: fix it, or notify the Director if it passes because its criterion is already met. Repeat this whenever you revise them.
4. Call the Test Reviewer from the integration worktree. The prompt includes the acceptance criteria, the main plan, and the tests. If you fix anything, verify again that the tests still fail (as in item 3). Its round cap is `TestReviewer`.
5. If the `ReviewTests` stop is disabled, tests do not go to the Director: they are approved upon closing the cycle with the Test Reviewer. If it is enabled, show the Director the list of tests, what each one verifies in plain words, and the link to its file, and wait for approval. If they ask for changes, send them back through the Test Reviewer.
6. Commit the tests on the integration branch, if the step has any. From this point on, they are protected files.

## 4. The stages

Before starting the stages, run the Full Verifier in the main folder. If it already fails, notify the Director before continuing.

For each stage, create its branch and worktree from the integration branch, and launch an Implementer: an agent of your own program, using the `Implementer` model and reasoning from preferences, as described in `Check Preferences.md`. Parallel stages launch at the same time; sequential stages launch once the previous stage has been merged.

Tell each Implementer: its stage, the path to its worktree, its branch name, the paths to the main plan and its stage plan in the main folder, the path to `History/YYYY-MM-DD Step - Short step name/Reviews/stage-name/`, the path to this file, its round cap with the Stage Reviewer (`StageReviewer` in preferences), whether in a first code step it should skip `npm run setup` or the Verifier until creating them, and to follow the section "The Implementer's work".

If an Implementer needs a decision from the Director, it passes it to you: ask the Director and also record it in the "Questions" section of the main plan so it is not lost if the session restarts. That stage waits for the answer while the others continue. If it reports that the project does not yet have application logs, pass that notice to the Director. If an Implementer hands back unresolved findings from the Stage Reviewer, note them for the "Unresolved findings" section of the summary, and its stage still proceeds to integrated review. If the Director messages you mid-step to stop or steer something, notify the relevant Implementers.

If a stage involves a desktop application, you may request Computer Use permissions to inspect how it works.

## 5. The Implementer's work

In this section you are the Implementer of a stage: follow it in your own worktree; the rest of this file is for the Leader.

1. Read the main plan, your stage plan, whatever you need from `Bases`, and anything they cite from `Files/` in the main folder, because your worktree does not include `Files/`. Do only what your stage plan asks, and do not change anything unnecessary to fulfill it. The main plan is context only, so you understand the step and its business decisions: do not implement what it assigns to other stages. If you believe you need to touch something outside your plan, stop and notify the Leader.
2. Set up your worktree with `npm run setup`. If it fails, or requires manual steps, notify the Leader with the command output instead of resolving it yourself. Never copy secrets.
3. If your stage touches HTML or CSS and the project uses USE Scribe, start it as instructed by the `use-css` skill, but from the `USE Scribe` folder in your worktree rather than the main folder. Its `Settings.json` uses relative paths, so it watches your worktree folders, and the `ledger.usecss` you read is the one in your worktree. It can run alongside others because USE Scribe allows one instance per `Settings.json`.
4. Before coding, read `../../Common/Implement Software.md` and follow it (design, linter, focused tests, screenshot inspection, logs, and closing processes). If your stage creates the Verifier, follow `../../Common/Verifier.md`; if it creates the worktree commands, follow `../../Common/Worktrees.md`. If the project does not yet have application logs, notify the Leader.
5. When the stage is ready, run the Light Verifier in your worktree until it passes. If it still fails after 10 rounds, stop and notify the Leader. Never modify protected files.
6. Commit your changes on your branch.
7. Call the Stage Reviewer from your worktree as described in `../../Common/Call Reviewers.md` (also follow "Findings and fixes" to handle findings and make fixes). The prompt includes the main plan, your stage plan, and your changes against the integration branch extracted with `git diff step/short-step-name...HEAD`. Save its responses in `History/YYYY-MM-DD Step - Short step name/Reviews/stage-name/` in the main folder. If you make fixes, re-run the Light Verifier and commit. Your round cap is the one the Leader gave you: if any blocking finding remains when closing the cycle, do not stop; hand it over as unresolved findings.
8. When you close the cycle with the Stage Reviewer, close whatever processes you started (as described in `Implement Software.md`) and give the Leader a short summary: what you did, how many rounds you took with the Stage Reviewer and why it sent you back, suggestions to decide, any remaining unresolved findings, pre-existing issues found along the way, and your learnings.

If you need a decision from the Director, pass it to the Leader and wait for their reply.

## 6. Integrated review

When an Implementer hands over a stage:

1. Compare the stage's protected files against the integration branch with `git diff`, because if an Implementer modified a test to make it pass, the Verifier in their worktree would pass by cheating. If any protected file was altered (other than a Verifier newly created by the stage plan), revert that change, stop the step, and notify the Director, because this is unusual and needs their attention.
2. If there was no improper alteration, run the Light Verifier in the stage's worktree.
3. If `TwinTests` is enabled, write, without looking at the stage's code, a twin test for each acceptance test covered by the stage that can be repeated with different data of the same type. For example, if the test applies a 10% coupon to a $100 purchase, the twin applies a 15% coupon to an $80 purchase. Also, if the criterion states what happens at its boundaries (such as a 0% or 100% coupon), write one more twin test per boundary, because that is where code most often falls short. Repeat only that individual test per boundary, not its entire file. Run them in the stage's worktree without committing them. If any fails and the twin test is properly written, the code cheated or fell short: fix it as described in "Fixes". Delete the twin tests before merging the stage.
4. Call the Gate Reviewer from the stage's worktree. The prompt includes the main plan, the stage plan, and its changes against the integration branch.
5. If the `ReviewEachStage` stop is enabled, show the Director a short summary of the stage: what it did, how it went with the Gate Reviewer, and screenshots if it has a UI. Wait for their approval. If they request changes, make them as described in "Fixes" below, and run them back through the Light Verifier and Gate Reviewer.
6. When the gate finishes (and the Director approves, if the stop is enabled), merge the stage into the integration branch in the integration worktree, and resolve any conflicts. After each merge, run the Light Verifier in the integration worktree so you know immediately which merge broke something.

When all Implementers have delivered and all stages are merged:

1. Run the Full Verifier in the integration worktree, including the acceptance tests.
2. Call the Final Reviewer from the integration worktree. The prompt includes all step changes against the main branch, extracted with `git diff` from the main branch to the integration branch, without the plan or criteria, so it reviews blind.
3. Discard without debating the reviewer (since it does not know the plan) anything it reports that was an intentional decision in the plan.

With the Verifier, Gate Reviewer, and Final Reviewer:

- **Fixes:** If something fails or you make a fix requested by a reviewer, fix it yourself without sending it back to the Implementer, in the worktree where it was found: the stage worktree at the gate, or the integration worktree after merging. Every fix goes back through the Light Verifier, or the Full Verifier if the Full Verifier is what failed.
- **Caps:** Each reviewer's cap is in preferences under `GateReviewer` and `FinalReviewer`. The exception is the Verifier: if it still fails after 3 rounds, stop and notify the Director, because the code is not passing.

## 7. Finishing up

When the Verifier passes and reviews are complete, follow the `clean-tests` skill (`../clean-tests/SKILL.md`) in the integration worktree, and commit the cleanup on the integration branch. If cleanup returns a Full Verifier failure that did not come from cleanup, fix it as described in "Fixes" under integrated review.

Then write the summary and the row in `History/Metrics.csv`, as described in `../../Common/Write Summary.md`.

Alongside the summary, leave `Code View.html` in the step folder, a view solely for the Director so they can understand the part of the code that changed before reviewing the changes. It contains two Mermaid diagrams that the page renders on open without manual coordinates. Nothing is installed: the page loads Mermaid from the web with a line such as `<script src="https://cdn.jsdelivr.net/npm/mermaid@11.4.1/dist/mermaid.min.js"></script>` at a pinned version:

- **Where everything is:** The pieces that changed and who calls whom, in a grouped flowchart of at most about 12 boxes with a verb on each arrow. Color indicates only what is new, what moved unchanged, and what already existed. Each box has just a few words, and what it does appears in a panel when clicked.
- **What the system decides:** A classic flowchart with diamonds for decisions, one per new or changed business rule: from input to every possible outcome, including errors.

Below the diagrams, explain in text what did not change. In Mermaid, labels containing parentheses, commas, or colons must be quoted, or the diagram will not render.

When done, do not repeat the summary in chat: give the Director only the link to the summary and to the code view, and state the values you added to `History/Metrics.csv`.

Next comes the merge, which you perform and report to the Director along with the link to the summary:

1. **Check the main branch:** If the main branch has other uncommitted changes, do not merge anything and notify the Director. This step's folder and its row in `History/Metrics.csv` are uncommitted in the main folder and do not block the merge: they will remain unstaged alongside the merged changes so the Director commits them together.
2. **Bring the changes in unstaged and uncommitted:** Merge the integration branch (`step/short-step-name`) into the main branch with `merge --squash` (without the branch history), then run `reset` to unstage the changes without touching the files.
3. **Install and verify:** Install any dependencies changed by the step in the main folder and run the Full Verifier there. If it fails, notify the Director before they commit.
4. **If the Director requests fixes after the merge:** Make them in the main folder, re-run the Full Verifier there, and call the Final Reviewer again.

## 8. Feedback and closing

- **Feedback:** The Director tells you what needs adjusting for next time. Propose updates to the Verifier, linter, bases, or the project's `AGENTS.md`. The Director decides what gets added. Anything affecting design goes through `include-idea`.
- **Bases:** Check that the bases still describe what the code does. If they need updates, suggest using `include-idea`.
- **Step record:** Close the step as described in "Closing a step" in `../../Common/Steps Management.md`. If a criterion confirmed by a person remains, the step stays open.
- **Temporary files:** Once the Director commits the changes on the main branch, close anything left open in the worktrees and delete them along with their branches (stage branches and integration branch) using `git worktree remove --force` and `git branch -D`, and delete `Temp/short-step-name/` if it is empty.

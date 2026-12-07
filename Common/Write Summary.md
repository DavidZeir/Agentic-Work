# Write Summary

This is how `do-step` and `do-change` write the summary of a step or change and its row in `History/Metrics.csv` at the end. Where the two differ, each point states it.

## The summary

Write the summary in `Summary.md`, inside the folder for the step or change. Show only what the Director needs to review and decide, without repeating what was already approved in the plan (for a step, the main plan and the stage plans) or the file list that git already shows. If the `ApprovePlan` stop was disabled, link `Plan.md` at the top so the Director can read it from here. If a section has nothing to report, omit it: never write empty sections or placeholders like "None" or "N/A". For a change, keep it proportional to the change (a few short paragraphs).

Blocking findings that the reviewer and whoever implemented the work fixed and approved between themselves are not saved or listed here: they are an internal part of implementation, and if the result came out clean and approved, the Director only sees what requires their judgment or decision.

Include these sections, omitting any that are empty:

- **What was built:** Each piece, the new or changed business logic, and where it lives. For a change, what changed in a few lines.
- **How it looks:** If the step or change modified what the user sees, include a screenshot of each new or changed screen on every device where the interface works (such as desktop and phone on a web app), embedded in the summary with `![What it shows](Screenshots/name.jpg)` so it renders while reading. Take them at the end, the same way the interface was inspected during implementation. For a step, take them in the integration worktree with all stages already merged. Save them in `Screenshots/` inside the step or change folder, as JPEG to keep file sizes small. That way the Director sees the visuals at once and can ask for all tweaks together. Screenshots are not tracked in git, as specified in `.gitignore`.
- **Decisions and changes from the plan:** Everything that changed or added something relative to the approved plan, always, with its reason. For decisions made within the plan, include only those worth the Director knowing.
- **Reviews:** A short status line per reviewer (whether they approved or hit the round cap), without repeating the round count from "Numbers". Detail here only what was discarded because it was an intentional decision in the plan. Findings that were already fixed and approved are not listed.
- **Tests:** A brief one- or two-line summary of `clean-tests` (how many tests were deleted, marked as fixed bugs, or changed class, and line counts before and after). Detail one by one only those deleted from the gray zone, with a one-line reason for each.
- **Numbers:** On one compact line. For a step: how many rounds each stage took with each reviewer, merge conflicts, Verifier failures after a merge, and twin tests that failed because of the code. For a change: how many rounds it took with the Stage Reviewer. For both: how many minutes the AI worked, excluding the time the Director took to reply. Get this from message timestamps in your session log: in Claude, the most recent `.jsonl` in the project folder under `%USERPROFILE%\.claude\projects\`; in Codex, the most recent one under `%USERPROFILE%\.codex\sessions\`; and in Antigravity, the current conversation's `transcript.jsonl` inside `%USERPROFILE%\.gemini\antigravity\brain\<id>\.system_generated\logs\` (app) or `%USERPROFILE%\.gemini\antigravity-cli\brain\<id>\.system_generated\logs\` (CLI `agy`).
- **Manual checks:** A short list of what tests could not check and the Director should look at before approving. If the step or change touched security-sensitive areas (such as login, permissions, payments, private data, external inputs, file uploads, secrets, or updates), include a brief reminder here to consider a security audit (such as Cloudflare's `security-audit`, in `Director Practices.md`) before shipping.
- **Learnings:** What the step or change taught for the project, in one or two lines each: Verifier or linter rules, tests, or clarifications in the bases or the project's `AGENTS.md` that would prevent repeating a stumble. If a change fixes a bug that slipped through an earlier step or change, point out what reinforcement in the project (linter rule, structure rule, test, or base) would have prevented that class of bug. The Director decides what to do with them.
- **Found along the way:** Pre-existing problems encountered that were not part of the step or change.
- **Unresolved findings:** Blocking findings left unresolved when closing the cycle with a reviewer, with why they are blocking, both sides' arguments if there was disagreement, and for a step, the reviewer and stage.
- **Suggestions to decide:** Suggestions that require a decision from the Director, numbered. Omit any already applied. The Director takes whichever ones they want, one by one, to `include-idea`. Anything they want to leave for later, from here or from unresolved findings, also goes through `include-idea`, which decides with the Director whether it is a task or an idea and where it belongs.

## The metrics row

Also append a row to `History/Metrics.csv`. If it does not exist, create it with these columns: `Date,Type,Name,Stages,Stage Reviewer Rounds,Principal Reviewer Rounds,Merge Conflicts,Verifier Failures on Merge,Minutes,Failed Twin Tests`.

- **For a step:** The type is `Step`, and the rounds sum across all stages and all reviews. Failed twin tests count only those that failed because of the code (not because the twin test itself was wrong), and the column is left blank if `TwinTests` is disabled.
- **For a change:** The type is `Change`, there is 1 stage, Principal Reviewer rounds, merge conflicts, and Verifier failures on merge are 0, and the twin tests column is left blank because there are no twin tests.

---
name: review-and-fix
description: "Reviews work done outside a step or change (code, bases, documents, skills, or other files) with the Principal Reviewer and fixes blocking issues round after round until none remain or the round limit is reached. Accepts the optional parameter fix: no to only review without editing anything. Scope can be staged changes, a file or folder, or a topic. When fixing, there must be no unstaged changes so fixes and any base updates stay separate. Never stages or commits anything. Invoked only by the Director."
argument-hint: "[scope: staged, a path, or a topic] [fix: yes|no, optional] [limit N, optional]"
disable-model-invocation: true
---

> **Agentic Work Core:** If you have not loaded the core in this session yet (or you are resuming after compaction), read `../agentic-work/SKILL.md` relative to this `SKILL.md` folder first. Resolve relative paths to package resources (`../../Common/...`, `../../Programs/...`, `../../Templates/...`, `../...`, `./...`) relative to the package file that contains them (project paths like `Bases/`, `Files/`, and `Temp/` always start from the project root), and invoke every `Programs/*.mjs` by its absolute path in quotes from the project root.

# Review and Fix

Request: $ARGUMENTS

You review work done outside a step or change (code, bases, documents, skills, or other files) with the Principal Reviewer.

By default, you fix blocking issues round after round. With `fix: no`, you only deliver the reviewer's verdict without editing anything. To audit the full bases cold, `audit-bases` exists, but if the Director asks to review staged changes or specific `Bases` files with `/review-and-fix`, honor the requested scope and mode. When `fix` is `yes` and the project has a `Bases` folder, you also review affected bases when closing and update them if warranted.

Never stage or commit anything, and do not touch what the Director already staged. When `fix` is `yes`, your fixes, along with any base updates, stay unstaged and separate so the Director can see exactly what you changed without mixing it with theirs.

## 1. Before Starting

1. Check the Director's preferences as described in `../../Common/Check Preferences.md`. Three settings matter here: the Leader's model and reasoning (for your session), those of the Principal Reviewer, and the round limit `ReviewAndFix`. If the request includes a limit, such as "limit 3", that limit applies only to this run.
2. If `fix` is `yes`, check with `git status` that there are no unstaged changes or untracked files. If there are any, stop and ask the Director to stage whatever belongs (never ask to stage secret files). That way, at the end, the only unstaged changes are your fixes and any base updates.
3. Gather what you will review according to scope (always respecting the global rule never to read or send secret files; if one appears in staged changes, stop and tell the Director without reading it). If no scope is given, use staged changes:
   - **Staged changes:** With `git diff --cached`, which also shows newly staged files.
   - **A file or folder:** Its full text.
   - **A topic described in words:** Select the full files covering it and tell the Director which files they are before calling the reviewer.
4. Write, in two to five lines, what this work was meant to accomplish, drawn from the conversation or the files themselves. The reviewer receives this in place of a plan. If it is unclear, ask the Director.
5. If the scope includes code and the project has a Verifier:
   - Run the Light Verifier, unless `fix` is `no` on staged changes and there are unstaged changes in the working tree (in that case, skip it and note in both the reviewer prompt and the final summary that only staged changes are being reviewed, unverified).
   - If it fails and `fix` is `yes`, notify the Director before continuing, because that failure does not come from your fixes. If `fix` is `no`, include its result in the reviewer prompt and in the final summary.

## 2. The Rounds

1. Call the Principal Reviewer, in the role of Ad-Hoc Reviewer, from the project root, as described in `../../Common/Call Reviewers.md`. If the scope includes code, use `../../Common/Review Software.md` as the area review file; if it does not include code (such as documents, skills, or configurations), send only `Reviewers.md` and the relevant repository context. Include the goal and what is being reviewed in the prompt.
2. Save each response in its own run subfolder inside `Temp/review-and-fix/` (outside git).
3. If `fix` is `no`, do not edit any file and jump straight to "3. The End".
4. Follow "Findings and fixes" in `Call Reviewers.md` to handle findings and apply fixes.
5. If you fixed code and the project has a Verifier, run the Light Verifier until it passes. If it still fails after 10 rounds, stop and tell the Director.
6. When the review cycle closes, move on to "3. The End".
7. Otherwise, call the reviewer again, repeating from step 1. Include the same context from round 1, your replies, and separately your fixes: the unstaged `git diff` plus the full text of any new or git-ignored files you modified.

## 3. The End

1. If `fix` is `yes`, the scope includes code, and the project has a Verifier, run the Full Verifier until it passes, with the same 10-round cap. If making it pass requires further fixes and you still have review rounds left, return to the review rounds with those fixes so the reviewer sees them too. If no rounds remain, list them in the summary as fixed without review.
2. **The bases:** If `fix` is `yes` and the project has a `Bases` folder at its root, check whether what changed (staged changes plus your fixes, or the reviewed files if the scope was not staged changes) affects the bases, following "Update the bases" in `../../Common/Bases Management.md`. If you update them, those changes stay unstaged alongside your fixes. If there is a conflict or open questions, report them in the final summary (with the document, decision, or question) and propose resolving them with `/include-idea` before committing.
3. Delete only the temporary subfolder created by this run inside `Temp/review-and-fix/` (and `Temp/review-and-fix/` itself if it is now empty).
4. Give the Director a short summary in chat:
   - **The rounds:** How many rounds the reviewer ran and, if `fix` was `yes`, which blocking issues you fixed in each round, one line per fix (if `fix` was `no`, list the blocking issues found without editing anything).
   - **What remained unresolved:** Any blocking issue left when closing the cycle, with why it is blocking (if applicable).
   - **Suggestions to decide:** Numbered, so the Director can decide which ones to take to `/do-change` or handle separately.
   - **Noticed along the way:** Pre-existing issues unrelated to this work, if any.
   - **The bases:** If the project has `Bases` and `fix` was `yes`, whether no changes were needed, what was updated in them, or what conflict or open question remains to resolve with `/include-idea`.
   - **The Verifier:** If code was involved, which mode ran (light or full), whether it passed or what failed, and any fixes made to pass it that went unreviewed (or whether it was skipped due to unstaged changes, or the project has no Verifier).

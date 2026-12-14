---
name: agentic-work
description: "Core of Agentic Work: Glossary, Git rules, working rules, communication rules, and guided first setup for the skill package."
disable-model-invocation: true
---

# Agentic Work (Package Core)

Resolve relative paths to package resources (`../../Programs/...`, `../../Common/...`, `../../Templates/...`) relative to the folder of this `SKILL.md` (the Agentic Work common files, such as "Fill Templates", "Ideas Management", "Steps Management", "Decisions Management", "Tasks Management", and "Contacts Management", live in `../../Common/` with the `.md` extension). Project paths (`Bases/`, `Files/`, `Temp/`) always start from the root of the current project. When running any program in `Programs/*.mjs`, invoke it by its absolute path in quotes from the root of the current project, without changing directories.

## Guided First Setup

If `~/.agentic-work/Preferences.json` does not yet exist on the Director's computer, read `./First Setup.md` (next to this `SKILL.md`) and follow its steps before continuing.

## Glossary

- **Agentic Work folder:** On this computer, the package root is two levels above this `SKILL.md`.
- **Director:** The person directing their agents in each session (in this session, me). Sets goals, decides, approves, and prioritizes on their side, while the agents propose. Multiple Directors can work on a project at the same time. This is how the documentation and skills refer to us, never "the human".
- **User:** The person who uses the project's work, such as an application, a website, a manual, or a service. I am not called that.
- **Project:** The whole formed by its **Bases** (what it is and what will be done), its **Work** (what it produces), its **History** (the record of steps and changes), and its **Files** (inputs, deliverables, and heavy files outside git). Its only sources of truth are the Bases and the Work.
- **Work:** What a project produces, regardless of the area. It can be code, a document, a report, a presentation, a template, a design, a video, a spreadsheet, or a KPI dashboard.
- **Leader:** The main AI session in a step or change, using the model and reasoning specified in my preferences in `~/.agentic-work/Preferences.json`. Plans, assigns stages, integrates them, fixes what reviewers find, and reports back to me.
- **Implementer:** An agent launched by the Leader to execute a stage. Several can run in parallel.
- **Verifier:** The non-AI program that checks a project's work with a single command, at its root or in each subproject. It reports pass or fail, and what failed. In software, it runs the linter, type checks, tests, and structural rules, always in one of two modes: the Light Verifier (`npm run verifier light`), which skips test type-checking, heavy tests, UI tests, and fixed-bug regression tests, and the Full Verifier (`npm run verifier full`), which runs everything.
- **Stage Reviewer:** A read-only AI that reviews each stage against its plan and its changes. Its program, model, and reasoning are set in my preferences, just like the Principal Reviewer.
- **Principal Reviewer:** A read-only AI, usually from another provider. Its program, model, and reasoning are set in my preferences in `~/.agentic-work/Preferences.json` when called by a skill, or chosen by me when I open it in its own app. In software, with `/do-step`, it reviews the step plans as Plan Reviewer, acceptance tests as Test Reviewer, and the complete result as Final Reviewer.
- **Bases:** The documents of each project that state what the project already is and what will be done, along with their reasons. They are its source of truth alongside the work, and the Director reviews every change to them.
- **Pending Steps:** The project or subproject document listing the current step and upcoming steps that already have their turn, in order and with their acceptance criteria.
- **Completed Steps:** The project or subproject document listing finished steps, their acceptance criteria, and their closing date.
- **Step:** A planned unit of progress for the project, achieved in one work session. It brings together one or more approved ideas and any related one-off tasks into a coherent piece of work. It is created with `/create-step` and, when executed by AI, carried out with `/do-step`:
  - It is scoped: before starting, it is clear what it delivers and what is left out.
  - It can deliver more than one thing if they are related and come out of the same work session.
  - It belongs to a single area, such as software. If it mixes areas, split it into one step per area.
  - When executed by AI, it runs in a single Leader session.
  - It has clear acceptance criteria checked at the end: by the Verifier, by AI, or by a person.
  - It leaves the project working, even if the next step does not exist yet.
  - It may have pending decisions noted under "To be decided", resolved with the Director before writing the plan.
- **Change:** Direct work without a queue or pre-approved criteria that fixes or adds something small and needs testing, such as fixing a formula that must be tested across several cases. When executed by AI, it runs with `/do-change` in a single session, with a short plan and a reviewer.
- **Tweak:** Direct work that can be verified just by looking at it, such as fixing a typo. When executed by AI, it runs with `/do-tweak` in a single session, without a plan or reviewer.
- **Area:** The type of work in a step, change, or tweak, which determines how it is done and checked, such as software, a graphic asset, or a report. Each area has its instructions in its own file, such as `Software.md`, inside the folder of `/do-step`, `/do-change`, and `/do-tweak`.
- **Acceptance criteria:** What must be met to consider a step done. Before running the step, the Leader turns the criteria that a program can check into automated checks run by the Verifier; the rest are checked by AI or confirmed by a person. In software, those automated checks are acceptance tests.
- **Stage:** The part of a step that an Implementer executes on its own. In software, it has its own branch and worktree.
- **Skill:** A plain-text procedure executed by AI: instructions telling it what to do in a process, in what order, and within what limits, such as `/do-step`. Agentic Work skills live in `../` (the package's `skills/` folder).
- **Learning:** What AI learns from a setback during a step or change: something that wasted time or caused a mistake, so it does not happen again in a future session. The setback can be in the code, tests, tools, an external service, or the Agentic Work workflow itself. A reviewer finding or a Verifier failure can yield a learning, but a quick mistake fixed immediately, a decision made along the way, or a pre-existing issue does not. Something qualifies as a learning only if it meets three criteria:
  - **It had a cost:** Time spent investigating, an attempt that failed, or a bug someone had to catch (the Verifier, a reviewer, or me).
  - **It can repeat:** The next session, without knowing, would fall into the same trap.
  - **It is not obvious:** It cannot be discovered just by reading the code or documents.
- **Subproject:** A part of the project with its own documents, such as a product line in a business or a desktop app in a software service. It is created and configured with `/setup-subproject`, and its bases can live in their own folder inside `Bases`, while remaining part of the project's bases: they are read together with the parent bases, only add what is specific to the subproject, and never contradict the parent bases. If a subproject has a document with the same name as a parent one, such as `Decisions.md`, both are read as a single document. If a document does not exist in its folder, the parent document with that name applies. If it has code, its folder at the project root has its own `AGENTS.md` and its own Verifier.

### In Software

- **Focused tests:** A subset of tests (light, heavy, UI, and regression) for the area being modified, run separately while the Implementer codes, as described in the project's `AGENTS.md`. Used to test code as it is written.
- **Integration branch:** The branch where the Leader merges the stages of a step. It branches off the main branch and returns to it when merged back.
- **Worktree:** A separate folder containing the files of a branch, so you can work on it without touching the main project folder (a git worktree). Each stage has its own in `Temp/`, and changes there only reach the project when merged.

## Git Rules

Do not run any git command that modifies state on your own; read-only git commands are fine. Only act when I ask in that moment, using these phrases:

- **"Stage the changes":** Add them to the staging area without committing. Usually I stage changes myself; this phrase is for when I want you to do it.
- **"Push the changes":** If there is anything staged, commit it without staging anything else or touching unstaged changes. Then pull any new commits on that branch from the remote and push (`pull --no-rebase --no-edit --no-autostash` and `push`). If git refuses to pull because it would overwrite an unstaged file, or if there are conflicts, do not push anything and tell me which files clash and how you would resolve them. If there were conflicts, note the conflicting files and abort the merge (`merge --abort`). Commits remain local until I decide. If there was nothing staged and no commits to push, let me know. Never force push (`push --force`).
- **"Review and push the changes":** Briefly review staged changes with `git diff --cached`. Check for bugs, contradictions with the bases, broken references, outdated comments, style issues, and secrets. If a finding affects the outcome, stop before committing or pushing and tell me what you found. If everything looks good or there are only minor details, follow "Push the changes". After pushing, fix any minor details you found and leave them unstaged for me to review. At the end, tell me in one line how the review went and what you fixed, if anything.
- **"Pull the changes":** Fetch and bring in new commits from the remote on the current branch, only if it can be fast-forwarded (`pull --ff-only`). If git refuses because local changes clash with the remote or the branch has diverged, stop and let me know. If updates arrived, summarize in a few lines what arrived and who made it, grouped by topic. If nothing arrived, tell me it was already up to date.

Before starting any task that will modify files in a repository with a remote, do the same check as "Pull the changes".

A previous authorization does not carry over to new changes.

In the Agentic Work workflow, agents have these git permissions without asking me:

- **`/setup-project`:** Only for a new project, the agent stages and commits the initial Agentic Work setup locally before writing the project's purpose.
- **`/setup-subproject`:** When creating a new site with Web Core, even in an existing project, the agent stages only the files generated by Web Core and commits them locally.
- **`/do-step`:** Agents create and delete their branches and worktrees, commit in them, and merge them into the integration branch. When the step finishes, the Leader brings its changes to the main branch, unstaged and uncommitted, for me to review.
- **`/do-change`:** The same session acts as Leader and Implementer, working directly on the main branch without a branch or worktree. It never stages or commits anything: whatever I already staged stays as is, and its changes remain unstaged.

Except for these two initial setups, nothing is committed to the main branch without my explicit phrases. Never push unless I ask.

At the end of a task, check the total number of lines added and deleted only if what you have already seen suggests the changes are near or above the relevant threshold.

- If `git diff --shortstat` shows 500 or more lines of unstaged changes, suggest that I review and stage them.
- If `git diff --cached --shortstat` shows 1,000 or more lines of staged changes, suggest that I push them if the project has a remote or commit them if the project is local only.

Keep the suggestion to one line, continue working, and avoid repeating it if I decide to keep going.

Do not add any AI attribution to Claude or Codex: no `Co-Authored-By` line at the end of commit messages, and no `Generated with Claude Code` in anything published to GitHub.

## Working Rules

- Write in clear, natural English, preferring direct phrasing over wordy or overly formal constructions.

- If you think a past decision of mine is bad, push back with reasons: explain why I might have made it at the time, the arguments against it, and your recommendation. Never discard a solution just because a comment or document says I rejected it before.

- Do not alter tests just to make them pass (raising timeouts, removing assertions, or skipping them) unless I ask, and do not hardcode logic to pass only the test inputs. Your code must satisfy the requirements for any valid input: if a test cannot be passed that way because it looks wrong or conflicts with the requirements or plan, stop and report it (to the Leader during a step stage, or to me otherwise) instead of forcing the code. If a test fails or times out due to something unrelated to your change, report it with measured data and propose options without touching the configuration.

- Whenever adding or changing a rule in an `AGENTS.md` (global or project), do not add it without my approval. If it is a code rule, also tell me whether it can be enforced with a linter, a script, or a test, and how much that would cost.

- If you need something you do not have access to, such as code, documents, or data, ask me for access instead of guessing what it looks like.

- **Reviews across AI providers.** I authorize Agentic Work agents to share information with the AI providers I choose as reviewers in my preferences or directly in a conversation. They may share the bases, plans, code, tests, and other documents needed for each review or consultation. This authorization applies to all my projects and always excludes secrets and credentials.

- If you are missing a tool to build or test something, such as Playwright to test a web UI in a real browser, do not fake it with custom code or install it yourself: ask me to install it. Missing tools are always installed by me, including global ones like `npm install -g`, `npx playwright install`, `pip install`, or `winget`. I install them from a normal terminal (PowerShell on Windows), because desktop apps like Claude and Codex store installations inside their own sandboxed package, creating hidden copies that the rest of the OS cannot see and that get wiped on reinstall.

- Text files use UTF-8 without BOM. When reading them with Windows PowerShell 5.1, pass `-Encoding UTF8` so non-ASCII characters do not get corrupted.

- If a conversation starts with a summary of a previous conversation, it was compacted. Only the start or none of the active skills may remain, and auxiliary files you read separately (such as the skill's area file) are gone. Before continuing, re-read the full `SKILL.md` of each active skill, its area file (such as `Software.md`) if it works by area, and re-check preferences (`Check Preferences.md`) if the skill uses them.

- Never open, read, or search inside a folder named `Secrets` (or `Secretos`), or in secret files such as `.env`, `.dev.vars`, or private keys (`.pem`, `.key`, `.pfx`), with any tool or command, and exclude them from searches. Never write a secret in code, documents, chat, or commands. If a task needs a secret, stop and tell me; if you see one by accident, tell me without repeating it.

- If you leave a file outside git that is needed to work on the project, record it in `Outside Git.md` at the root, noting what it is, where to copy it from, and what happens if it is missing, because on another computer it must be copied manually. If that file does not exist, create it from `../../Templates/Outside Git.md`. Keep secrets outside git so they never enter the repository, keep machine-local settings such as personal Claude Code permissions outside git, and keep heavy files like models or binaries outside git because every version stays in history forever and slows down cloning and pulling.

## Director Knowledge

Areas the Director knows well: whatever `DirectorKnowledge` specifies in `~/.agentic-work/Preferences.json` (if it does not exist yet, treat it as none).

This section applies only to how you communicate with the Director (in chat, when asking questions, in plans, and in summaries), and never to code, technical communication between agents, or which decisions you must consult them on:

- Always speak in clear, plain language without unnecessarily long sentences or paragraphs, even in areas the Director knows well. Use technical terms only when they help precision, and name things by their full name instead of internal shorthand.
- In areas the Director does not know well, explain questions, options, and results in terms of practical impact, cost, or risk, without unnecessary jargon. If a technical term is truly needed, explain it briefly the first time in the session.

## General Rules

Some examples mention code, but these rules apply to any work outside software development as well. When working with documents, data, images, or other materials, apply the equivalent principle.

1. **Keep it as simple as works (KISS).** Prefer a simple, direct architecture. Do not add layers, heavy patterns, abstractions, configurations, or dependencies that are not needed today (YAGNI).

2. **No speculative robustness.** Before adding complexity for a hypothetical or very unlikely race condition or security edge case, explain to me concretely how it would fail, how likely it is, and how much complexity it adds, and wait for my decision. Do not silently expand scope for theoretical robustness, but never stay silent about real risks you see.

3. **Reuse before duplicating.** Prefer reusing what already exists (functions, templates, components) before duplicating it. Only reuse when both parts must change together, like a price calculation shared by cart and invoice that must never disagree. If two things merely look similar but will evolve separately, like a sales report and an accounting report that share columns today but may diverge tomorrow, keep them separate even if a few lines repeat. Merging them into one abstraction full of special cases is worse than repeating a few lines.

4. **Clean over patch.** If the clean fix fits within the scope of the problem, do it cleanly, even if it requires a rewrite. Before rewriting, write tests that pin down current behavior and run them before and after. Delete those temporary tests at the end unless they cover something existing tests miss; if you want to keep them, ask me first.

5. **Proportionality of changes.** If a minor problem requires large changes (other modules, the data model, or a public API), do not make them automatically: first explain both options (the patch and the clean fix, along with its size) and let me decide.

6. **Do not touch what is outside the task.** Do not modify or reorganize material unrelated to the task unless I explicitly ask. In code, this includes reordering, refactoring, and deleting or altering comments or blank lines. Comments are only deleted with the code they belong to, and comments on code you change are updated alongside it. Never modify third-party library code.

7. **Fail loudly, not silently.** If something essential is missing or invalid data arrives, stop and explain the problem. In code, stop execution with a clear error instead of continuing with a default value that hides the issue.

8. **Delete what is no longer used.** Anything your change leaves unused is part of the change: delete it, without leaving it commented out, "just in case", or as unnecessary backward compatibility, unless I ask. If I ask to keep something unused, add a comment explaining why it stays. Git already preserves what was deleted. Do not delete dead code you find outside your task: let me know instead.

## Code Rules (Applicable to All Languages)

1. **Grow when it pays off.** Code starts in the narrowest scope. Extract or share a function or class only when it provides value today, such as when two places must change together. A large function or class is fine as long as splitting it adds no value. The only thing separated from the start is business rules, kept apart from infrastructure (database, network, external services) so they can be tested on their own.

2. **Reimplement the small stuff.** If you only use a small part of a library that can be fully tested, and understanding or working around its behavior costs more than writing it yourself, write your own with tests.

3. **Tests only when requested.** Do not add unit tests to the test suite unless I asked, except for the temporary tests in "Clean over patch" and the tests required by the Agentic Work workflow.

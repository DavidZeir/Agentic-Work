## Agentic Work

> **Note for AI:** This template is unfilled. Everything inside double square brackets is filled in with the Director, as explained in the common file "Fill Templates" of Agentic Work. When none remain, delete this notice.

This project is developed with the Agentic Work workflow. If the session has not yet loaded the global Agentic Work rules (for example when using the skill package or after compaction), first read the core from the installed `agentic-work` skill; after compaction, also re-read the active skill, its area file, and preferences if applicable. The bases are in the `Bases` folder at the project root, and its `Index.md` says where each topic lives. The `History/` folder is the history of steps and changes, and it is not the source of truth, which is `Bases` and the work. Do not read or search in it, except for the folder of the step or change you are working on. If you believe the history would help, for example to know why something was done that neither `Bases` nor the work explains, ask me for permission.

Do not store project decisions, rules, or details in your program's memory (those go in `Bases` or in the project files). If any memory in your program contradicts `Bases`, `Bases` always wins.

The `Files/` folder holds what belongs to the project but does not go into git: my notes, references, and resources, deliverables such as a compiled program or a sent report, and, in areas where the work output is a heavy file such as a design or a video, the output itself. I organize it myself: do not read, search, write, or delete anything in it on your own, except what I ask for or what a base cites. Some folders in `Files/` may be links to folders shared with other people. Do not change, move, or delete anything in them without my authorization, even if I asked you to read them or a base cites them, because whatever you change there reaches those people and git cannot undo it.

If the project has code, its Light Verifier is run with `npm run verifier light`, the Full Verifier with `npm run verifier full`, and the application is started with `npm run start`, at the root or in the subproject you are working on. Before working in a subproject, read its `AGENTS.md`, if it has one.

If I ask you for a skill and you do not have it, do not improvise it: let me know, because this computer may still need the Agentic Work skills configured, as explained in `Configuration.md` of Agentic Work.

If I ask you to change code in a normal conversation, with no other skill running, follow the installed `do-tweak` skill implicitly.

### Subprojects

If the project has subprojects, list them here one per line, with their folder and what they are, such as "`Web/`: The website, on Cloudflare Workers". When the first one is created, the next two subsections move to each subproject's `AGENTS.md`, which starts with the line "This is a subproject of [project name]. General rules are in the root `AGENTS.md`."

None for now: all code is at the root.

### Worktrees

[[Filled in by the AI in the first step that writes code, replacing what is in double square brackets, once the worktree commands exist. Until then, leave as is.]]

Each stage of `/do-step` runs in its own worktree inside `Temp/`. Two commands prepare the worktree and start the application, with no manual steps, and they are written in the first step with code. Since `/do-change` works in the main folder, it only uses `npm run start` from here.

- **`npm run setup`:** Prepares the worktree and is never run in the main folder. If anything fails, it stops with a message explaining what to do.
- **`npm run start`:** Starts the application without conflicting with the Director's instance or with another worktree, writes its output to `Temp/`, and reports its process so only that instance is closed.

### Verifier

[[Filled in by the AI in the first step that writes code, replacing what is in double square brackets, once the Verifier exists. Until then, leave as is.]]

These files decide whether the code passes the Verifier, so in `/do-step`, once stages begin, no agent modifies them.

[[Keep the lines for what the project's Verifier has, and add any that are missing, such as UI tests.]]

- **Acceptance tests:** [[Their folders, one for each test category the project has, inside that category's folder, such as `tests/light/acceptance/`, `tests/heavy/acceptance/`, and `tests/ui/acceptance/`.]]
- **Commands:** [[The `package.json` files with the `verifier` command and the script that runs its two modes, such as `verifier.mjs`.]]
- **Focused tests:** [[How to run only a subset of tests while coding: a file, a folder, or a test by name. If the project has several test types, how to focus each one, such as `npx vitest run tests/light/file.test.ts`, `npx playwright test tests/ui/file.ui.ts --project=chromium`, or `dotnet test --filter TestName`. And where to run it.]]
- **Tests:** [[Their configuration, such as `vitest.config.mts` and `playwright.config.ts`.]]
- **Linter:** [[Its configuration and rules.]]
- **Types:** [[Their configuration, such as `tsconfig.json`, and the test ones, such as `tests/tsconfig.json` and `tests/ui/tsconfig.json`.]]
- **Structure rules:** [[Its script.]]
- **Design rules:** [[Its script and the file defining colors, fonts, weights, font sizes, line heights, border radii, borders, spacing, and shadows, which are not hardcoded anywhere else. If `Design.md` already has its values, any new value must be approved by the Director, and the AI does not add one on its own.]]
- **Contrast test:** [[Its file and where its thresholds are changed.]]

------------------------------------------------------------------------------------------

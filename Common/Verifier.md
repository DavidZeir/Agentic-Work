# Verifier

This is how a project's Verifier is created. It is created in the project's first code step, together with the two worktree commands explained in `./Worktrees.md`.

## What gets created

In the first code step, the plan includes creating the Verifier, application logging, and the two worktree commands, and filling in the project's (or subproject's) `AGENTS.md` with the technical details the AI needs in every session. The Verifier's `package.json` goes at the project root or subproject root. If the project uses a technology that has a file in `../Connectors/`, read it first: it specifies what the project already comes with and what changes for that technology.

The "Verifier" subsection is already included in the Agentic Work section of `AGENTS.md` from the template, or in each subproject's `AGENTS.md`. Fill in everything inside double brackets, namely where acceptance tests live and which files belong to the Verifier. Everything else goes after the closing line of that section. Anything that is the same across all projects, such as the Principal Reviewer model, stays in the Agentic Work folder: do not copy it into the project.

## How it enters the first step

When a new code project or subproject does not yet have `npm run setup` or `npm run verifier`, the Leader follows this order inside `/do-step`:

- **First foundation stage:** A first stage creates the minimal project structure, `npm run setup`, `npm run start`, and the Verifier, and fills in the "Worktrees" and "Verifier" subsections of `AGENTS.md` (following `./Worktrees.md` and the technology connector in `../Connectors/`, if applicable).
- **Order with acceptance tests and remaining stages:** If the test runner does not yet exist on the main branch and the step has automatable criteria, that first stage delivers only the foundation and tooling (without implementing the step's feature yet). The Leader creates the integration worktree, runs and merges that first foundation stage, writes and checks the acceptance tests in the integration branch right after merging it, and then launches the feature stage or stages (which only wait on that merge and then run in parallel or in series per the plan). Only if the step has no automatable criteria can everything go in a single stage, creating the foundation first and running `npm run setup` and the Light Verifier before handing it off.
- **Pending commands:** While `npm run setup` or the Verifier do not yet exist, skip each run that `do-step` requests until they are created. As soon as `npm run setup` exists in a worktree where it was skipped, run it there before the first Verifier check.

## How it works

With a single command at the project root or subproject root, the Verifier runs:

- The linter, which checks code style and common mistakes.
- Type checking, which also rejects unused code (such as `noUnusedLocals` and `noUnusedParameters` in TypeScript). Tests have their own config, such as `tests/tsconfig.json`, because tests use types the production code does not, and it runs separately because test runners like Vitest do not type-check tests.
- Local TypeScript or C# code tests written by the Implementer while working.
- End-to-end UI tests, with Playwright for web apps or FlaUI for desktop apps.
- Structure rules: programs that check project structure across files rather than line by line, for example ensuring `src/core` never imports anything from `src/project`. These are the rules from `AGENTS.md` that a program can enforce.
- Acceptance tests.

It always runs in one of two modes, so you do not wait for slow tests every time:

- **Light Verifier, `npm run verifier light`:** Runs everything except test type-checking, heavy tests, UI tests, and fixed-bug tests.
- **Full Verifier, `npm run verifier full`:** Runs everything, including test type-checking, heavy tests, UI tests, and fixed-bug tests. Skills specify when to run it.

**Codex on Windows.** If Playwright finishes the tests but hangs while shutting down the local server, and you confirm that the restricted environment blocks `taskkill`, rerun only the UI tests outside that environment with the required permission.

Tests are organized inside `tests/` into folders by class (`light/`, `heavy/`, and `ui/`, with `acceptance/` inside each), and tests for previously fixed bugs carry the prefix `"Fixed bug:"` in their name, following the criteria in `../skills/clean-tests/SKILL.md`. Non-test files shared across folders, such as `tsconfig.json`, go at the root of `tests/`.

The `light` mode filters by exclusion (excluding the `heavy/` and `ui/` folders and tests whose name starts with `"Fixed bug:"`), with no manual list to maintain: that way any test outside the excluded folders still runs, and a fixed-bug test can live in any of the three folders because the folder indicates execution cost or environment while the prefix indicates why the test exists.

The mode keyword is read by a small script, such as `verifier.mjs`, which runs the requested mode's steps one by one. Without a keyword, or with an unknown one, it stops and prints the two available modes instead of picking one on its own. In `light` mode, it measures how long the light tests themselves take (excluding compilation, runner startup, linter, and type checking) and, if they exceed the threshold (5 seconds is a good starting point, configured in `verifier.mjs`), prints a non-failing warning suggesting running `/clean-tests` or moving the slowest tests to `heavy/`, listing the 5 slowest tests if the runner reports per-test timings.

UI tests start their own copy of the application on a port derived from their folder path, so multiple worktrees can run them at the same time without colliding with each other or with the Director's instance. If that port is busy, they take the next free one. The port is chosen once at startup and passed via an environment variable to test worker processes, since each worker re-reads the config. Firefox tests run in a single worker, one after another, because each process launches its own Firefox with a fresh profile and several at once saturate disk I/O. In addition, if a Firefox test fails, it is retried once, because in its first minute Firefox sometimes times out. In Playwright, that is `workers: 1` and `retries: 1` on the Firefox project. Chromium and WebKit tests are not retried.

The mode runner script (such as `verifier.mjs`), the UI test config (such as `playwright.config.ts`), and the test type-checking config (such as `tests/tsconfig.json`) are also Verifier files: changing them could skip a test, so the "Verifier" subsection of `AGENTS.md` lists them alongside the rest.

The Verifier is unique to each project or subproject and lives inside it, though you can look at a recent large project's Verifier for inspiration, not content.

It only checks and never modifies code: the Implementer runs the linter's auto-fix while coding. The style rules from `../skills/agentic-work/SKILL.md` that a program can check also go in as linter rules with messages explaining how to fix violations, and almost all of them auto-fix. All rules remain documented in `../skills/agentic-work/SKILL.md`: the linter only checks compliance.

If the project has a user interface, it also includes design rules:

- **Single source of truth:** Colors, fonts, weights, font sizes, line heights, border radii, borders, spacing, and shadows are defined once, in the place appropriate for the technology (such as CSS variables or XAML resources).
- **No hardcoded values:** The rule rejects those values written by hand in other stylesheets and templates, reporting where they are and what to do, so the AI does not invent values.
- **Spacing:** Values smaller than the first scale step and fine adjustments smaller than that on a single step are also allowed. Nothing is multiplied or divided, except multiplying by -1.
- **Matching the bases:** Each token is compared against the row with the same name in `Design.md`, if the bases already define its values. The rest of that document is ignored.
- **Widths:** Content width is also checked against its row. Other widths, such as a form field width, belong to each element and are written directly as numbers without a variable.
- **New values:** If a value not in the brand is needed, the error message tells the AI to ask the Director instead of adding it itself, because the Director approves changes to the bases.

It also includes a contrast test: it opens each screen in each theme and fails if any text falls below 2.5 to 1, or 2 to 1 for large text. Each project can adjust these thresholds.

The project's `AGENTS.md` documents these rules so the AI follows them while coding, not only when the Verifier rejects them. If the technology connector includes them, they are already covered; otherwise, write them in the project. The Director can remove them if they do not want them.

Language-general rules and rules specific to a project type do not live in Agentic Work: they come from the project's technology (as described in its `../Connectors/` file) or are written in the project. If the Director has style rules in `~/.agentic-work/` (such as `~/.agentic-work/style-rules.mts`), they are copied into the project (for example, `Programs/style-rules.mts`) and committed to the repository alongside the rest of the Verifier. The linter loads them if the file exists.

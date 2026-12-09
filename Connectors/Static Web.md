# Static Web

What you need to know for static websites built with plain HTML, CSS, and JavaScript, without an application server or heavy dependencies (landing pages, portfolios, informational sites, and test projects).

## On each computer

- **Git and Node.js 22 or higher:** The same base prerequisites from `Configuration.md`. No compilers, databases, or cloud accounts are needed to develop and verify the site locally.
- **Playwright (only if the project adds browser tests):** Not installed by default. If a later step needs to verify visual or interactive behavior in a real browser, the Director installs Playwright when needed.

## How the project starts

When setting up the project with `/setup-project`, only the bases and method structure are created (you can work with local git, without a remote GitHub repository if it is a test project). The site folder (for example `site/` or `public/`) and the startup and verification files are created in the first step with code, copying the templates from `Connectors/Static Web/` and following "How it enters the first step" in `../Common/Verifier.md` and `../Common/Worktrees.md`:

- `package.json`: Copied to the project (or subproject) root with the `verifier`, `setup`, and `start` commands.
- `setup.mjs`: Copied to `Programs/setup.mjs`, adjusting `SiteFolder` if the site uses another name.
- `start.mjs`: Copied to `Programs/start.mjs`, adjusting `SiteFolder` if the site uses another name.
- `verifier.mjs`: Copied to `Programs/verifier.mjs`, adjusting the top constants (`SiteFolder`, `MainPages`, and `TestsFolder`) for the project.

## Worktrees

### Setup

- `npm run setup` (`Programs/setup.mjs`) checks that it is running in a worktree and that the site folder and its base files exist. If the project has no dependencies in `package.json`, it finishes without installing anything. If it later adds dependencies (such as a linter or Playwright), it runs `npm ci`.

### Start

- `npm run start` (`Programs/start.mjs`) starts a lightweight static HTTP server written with native Node modules (`node:http`, `node:fs`, `node:path`), with no external packages, serving the site folder on a port derived from the worktree path (as required by `../Common/Worktrees.md`). That way multiple worktrees and test runs can execute in parallel without colliding.

## Verifier

`Programs/verifier.mjs` implements the two mandatory modes (`npm run verifier light` and `npm run verifier full`), keeping the shared split from `../Common/Verifier.md` and halting with a clear error if the mode is missing or unrecognized:

- **`light` mode:** Checks, without launching a browser, that main HTML pages exist and are non-empty, that there are no broken local paths in links (`href`), images (`src`), stylesheets, or scripts, and that the site's `.js`, `.mjs`, and `.css` files have no basic syntax errors, and runs the light tests in `tests/` with `node --test` (excluding `tests/heavy/`, `tests/ui/`, and tests prefixed with "Fixed bug:"). In addition, the project adds the design rules check in the same file (centralizing variables in one place without loose hardcoded visual values from the first step and, once the applicable project or subproject `Design.md` has approved values, comparing against it).
- **`full` mode:** Runs everything from `light` mode, starts the local server on the worktree-derived port (or the next free one, reusing `Programs/start.mjs`), checks over HTTP that main pages and assets respond with status 200, and runs all tests in `tests/` (passing `SITE_URL` in the environment for acceptance tests against the served HTML, plus Playwright UI or contrast tests only if the project has already adopted Playwright), always stopping the server when done.
- **No Playwright by default:** To keep this connector lightweight and free of heavy installs, as long as the project does not use Playwright, browser contrast tests and automated screenshots during implementation, stage review, and summaries are skipped: the Director inspects visual appearance by opening the site in their browser with `npm run start`, and that exception is recorded in the project (or subproject) `AGENTS.md`. If a step requires verifying interactivity or appearance in a real browser, the Director decides whether to install Playwright.

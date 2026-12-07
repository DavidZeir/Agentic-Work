# Static Web

What you need to know for static websites built with plain HTML, CSS, and JavaScript, without an application server or heavy dependencies (landing pages, portfolios, informational sites, and test projects).

## On each computer

- **Git and Node.js 22 or higher:** The same base prerequisites from `Configuration.md`. No compilers, databases, or cloud accounts are needed to develop and verify the site locally.
- **Playwright (only if the project adds browser tests):** Not installed by default. If a later step needs to verify visual or interactive behavior in a real browser, the Director installs Playwright when needed.

## How the project starts

When setting up the project with `/setup-project`, only the bases and method structure are created (you can work with local git, without a remote GitHub repository if it is a test project). The site folder (for example `site/` or `public/`), `package.json`, `verifier.mjs`, and the `npm run setup` and `npm run start` commands are created in the first step with code, following "How it enters in the first step" in `../Common/Verifier.md` and `../Common/Worktrees.md`.

## Worktrees

### Setup

- `npm run setup` checks that the site folder and base files exist in the worktree. If the project has no dependencies in `package.json`, it finishes without installing anything; if it later adds dependencies (such as a linter or Playwright), it runs `npm ci`.

### Start

- `npm run start` starts a lightweight static HTTP server written with native Node modules (`node:http`, `node:fs`, `node:path`), with no external packages, serving the site folder on a free port derived from the worktree path (as required by `../Common/Worktrees.md`). That way multiple worktrees and test runs can execute in parallel without colliding.

## Verifier

The first step with code creates `verifier.mjs` in the project (or subproject) root with the two mandatory modes (`npm run verifier light` and `npm run verifier full`), keeping the shared split from `../Common/Verifier.md` and halting with a clear error if the mode is missing or unrecognized:

- **`light` mode:** Runs the project's light tests (excluding `heavy/`, `ui/`, and tests prefixed with "Fixed bug:") and also checks, without launching a browser, that main HTML files exist and are non-empty, that there are no broken local paths in links (`href`), images (`src`), stylesheets, or scripts, that CSS and JS have no basic syntax errors, and that styles follow the design rules (centralizing variables in one place without loose hardcoded visual values and, once the applicable project or subproject `Design.md` has approved values, comparing against it).
- **`full` mode:** Runs everything from `light` mode, starts the local server on its own port, checks that main pages and assets respond with status 200 without errors, and runs the remaining project tests (acceptance tests in Node against the served HTML, plus Playwright UI or contrast tests only if the project has already adopted Playwright), always stopping the server when done.
- **No Playwright by default:** To keep this connector lightweight and free of heavy installs, as long as the project does not use Playwright, browser contrast tests and automated screenshots during implementation, stage review, and summaries are skipped: the Director inspects visual appearance by opening the site in their browser with `npm run start`, and that exception is recorded in the project (or subproject) `AGENTS.md`. If a step requires verifying interactivity or appearance in a real browser, the Director decides whether to install Playwright.

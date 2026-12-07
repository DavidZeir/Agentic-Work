# Implement Software

Common coding rules followed by `/do-step` Implementers (in their worktree) and the `/do-change` session (in the main folder).

## Interface design

If your work touches the interface, read `Design.md` first (if the bases include one) and follow it. If a color or size not in `Design.md` is needed, do not invent it or edit the bases on your own: notify the Leader (in a step) or ask the Director (in a change).

## Linter and tests while coding

- While working, run the linter's auto-fix, which handles almost all style rules automatically. The Verifier runs the same linter in check-only mode: it never modifies code.
- To test as you go, run the focused tests for what you are touching as described in `AGENTS.md`, and run UI tests only in Chromium: all three browsers are left for the Full Verifier.

## Viewing the application, screenshots, and logs

- When you need to view the application, start it with `npm run start`, which does not collide with what the Director has open or with other worktrees, and never uses production data.
- If your work has an interface, inspect it by taking and reviewing screenshots, and fix what you see before running the Verifier: on the web, with Playwright scripts; on desktop or mobile, from the screen or emulator.
- Screenshots and logs go in the `Temp/` folder where you are working (each project defines how logs are stored). When something fails, read the logs instead of guessing.
- Close only what you started, by process ID, and never by process name, because the Director, other worktrees, or the main folder may be running programs with the same name.

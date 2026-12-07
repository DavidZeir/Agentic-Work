# Worktrees

This is how a project's two worktree commands, `npm run setup` and `npm run start`, are created. They are created in the project's first code step, together with the Verifier explained in `./Verifier.md`. If a project that already has code is missing these commands, a change adds them and also fills in the "Worktrees" subsection of its `AGENTS.md`.

## What gets created

Both commands go in the Verifier's `package.json`, at the project root or the subproject root. If the project uses a technology that has a file in `../Connectors/`, read it first: it specifies what the project already comes with, such as these two commands, and what changes for that technology.

The "Worktrees" subsection is already included in the Agentic Work section of `AGENTS.md` from the template, or in each subproject's `AGENTS.md`. Fill in everything inside double brackets.

## The commands

Neither command requires manual steps. If something fails, each one stops with a message explaining what to do. If the project has subprojects, `npm run setup` is run inside each one included in the worktree.

- **`npm run setup`:** Prepares a worktree, and is never run in the main folder:
  - **Files copied from the main folder:** Those needed to work that are not in git, because a new worktree only contains tracked files. For example, `USE Scribe/USE Scribe.exe`, which the application needs, and personal linter rules, so the worktree's Verifier uses them too. Never copy secrets or keys.
  - **Files symlinked:** Development secrets, via a symbolic link to the ones in the main folder, so they are never copied. The symlink is created (for example, with `cmd /c mklink`) without administrator privileges when Windows Developer Mode is enabled. If it cannot be created, the command stops and tells the user to enable Developer Mode, instead of copying the files.
  - **Dependencies:** Packages the project downloads, such as `node_modules`, which git does not track: the command that installs them in the worktree (such as `npm ci`) and the folder where it runs.
  - **Database:** The command that creates the local database and loads synthetic test data, never production data. If the application has no database, omit this part.
- **`npm run start`:** Starts the application without colliding with the Director's instance or another worktree, writes its output to `Temp/`, and reports its process ID so only that instance is closed. Depending on the application type:
  - **Web application:** The command that starts it on a free port, in which folder, and where it writes its output. The ports used by the main folder, so they are not reused. Never with production data.
  - **Desktop application:** The command that builds and launches it, in which folder, and where it writes its logs. Whether two copies can be open at once and how to identify the one opened by the session, so only that one is closed. Where it stores its settings and data, so it does not touch the Director's or production data.
  - **Mobile application:** The emulator or simulator used, the command that builds and installs it there, and where its logs can be seen. The server it connects to, which is never production.

## Worktrees in a project with subprojects

Here, subprojects mean code subprojects, the ones listed in the "Subprojects" section of the project's `AGENTS.md`. A subproject that only has its own folder inside `Bases` does not count, because `Bases` is always included in full in every worktree.

The worktree only checks out root files, `Bases`, and the subprojects touched by its step or stage. It is created like this:

1. `git worktree add --no-checkout <path> <branch>`.
2. `git -C <path> sparse-checkout set --cone Bases <subproject> <other subproject>`.
3. `git -C <path> checkout <branch>`.

The main folder does not change, and commits made in the worktree leave all other subprojects intact. If you need to inspect a subproject not checked out in the worktree, read it in the main folder.

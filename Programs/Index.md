# Programs

Here live the programs of Agentic Work: code executed by the computer, unlike skills, which are instructions written in plain language and executed by the AI. What a program does costs no tokens and always produces the same result, because it interprets nothing: that is why it handles the part of the work that needs no judgment, leaving the AI for the part that does. It is the same principle as the Verifier, extended beyond checks.

A program can invoke the AI or a skill for the part that requires judgment, or it can run on its own from start to finish and hand the Leader only the result. When a skill uses one, the skill names it in the step where it is needed, just as it names the shared instruction files in `Common/`.

The programs here belong to Agentic Work and are run from here without copying them. What belongs to a single project, such as its Verifier or its worktree commands, goes in that project's folder.

Current programs:

- `Bases/`: Programs for project bases:
  - `Check.mjs`: Checks citations in a project's bases: that every link and every named document exists, that every cited section exists in its document, that every index lists the documents in its folder, and that every approved idea saved for later is cited in its owning document. With subprojects, a document cited by name is searched first in the citing document's folder and then upward, and each subproject also has its index, decisions, and approved ideas checked.

    It does not judge the content. It exits with code 1 if it finds broken citations. It is run by the skills listed in `Common/Index.md`, from the project root, as explained in `Common/Bases Management.md`. It only requires Node.
- `Share/`: Programs for sharing a project without its history (`History/`), bases, or references to Agentic Work, as well as Agentic Work itself without its development files:
  - `Copy.mjs`: Copies a project's files, as they sit in its folder, to the clone of its public repository, excluding bases, history (`History/`), `.ignore`, the `Files` folder, and `Outside Git.md`, and stripping the Agentic Work section from `AGENTS.md` and the bases, history, and `Files` blocks from `.gitignore`. It skips anything git ignores in the source and any secret files the method forbids reading, even if `.gitignore` lacks the rule.

    Before making changes, it verifies that the public folder is a git repository with no pending changes and prepares the copy. It preserves files ignored by git in the destination, such as `.vs/`. It does not stage, commit, or push anything: it shows what changed, and the Director reviews and pushes it. Run it by its quoted absolute path (resolving `./Share/Copy.mjs` relative to this file): `node "<absolute path to ./Share/Copy.mjs>" "project folder" "public project folder"`.
- `Preferences/`: Programs for the Director's preferences:
  - `Check.mjs`: Checks `~/.agentic-work/Preferences.json` (when run with no flag): that all required sections are present, that each model family exists for its program in `Models.json`, that the reasoning level is among those accepted by Agentic Work for that program (or for that family if it restricts its levels, such as `carbon` in Antigravity), and that the stop before pushing is enabled. For other models without a specific restriction, if a model does not support the requested level, its program may fall back to a lower one.

    If given the session's model and reasoning, it also checks that they match what is configured for the Leader, using the exact version name `Models.json` maps to its family. If the session's program does not expose them (such as Antigravity), it accepts `--program` and checks at least that the program's section exists in `Preferences.json`. It exits with code 1 if preferences are invalid, and with code 2 if the session does not match. It is run at startup by skills that use preferences, as explained in `Common/Check Preferences.md`. It only requires Node.
  - `Models.json`: The model families for each program, such as `opus` or `sol`, with the exact name of their current version, and the reasoning levels Agentic Work accepts for each program. Preferences name the family, so when a new version comes out, only this file changes.

Each program is added only when genuinely needed, and this file explains what it does.

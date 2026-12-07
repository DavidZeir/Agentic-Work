---
name: use-computer
description: Uses Codex computer use to interact with applications or browsers. Apply it whenever Codex uses computer use, even when it is only part of another task.
---

> **Implicit activation:** If the Director did not invoke you explicitly (with `/use-computer`, `/agentic-work:use-computer`, `$agentic-work:use-computer`, `$use-computer`, or from `/skills`), first check that the current project is connected (it has the `## Agentic Work` section in the current `AGENTS.md` or in the project root `AGENTS.md` referenced by a subproject). If it is not connected, stop here without loading the core or starting any setup.

> **Codex only:** This skill applies solely to Codex computer use.

> **Agentic Work Core:** If you have not loaded the core in this session yet (or you are resuming after compaction), read `../agentic-work/SKILL.md` relative to this `SKILL.md` folder first. Resolve relative paths to package resources (`../../Common/...`, `../../Programs/...`, `../../Templates/...`, `../...`, `./...`) relative to the package file that contains them (project paths like `Bases/`, `Files/`, and `Temp/` always start from the project root), and invoke every `Programs/*.mjs` by its absolute path in quotes from the project root.

# Use Computer

This skill applies only to Codex. Read it before using computer use, even if UI control is only one part of the task.

1. Follow the documentation and instructions of the available computer use tool. Maximize the main window of every application that supports it before interacting with it.
2. To select all text, use Right Ctrl + A (`Control_R+a` in `@oai/sky`).
3. When the entire UI control task is finished, record its completion as directed by the tool and reset every session you used to release the capture that leaves the yellow border on screen. If you used `cua_repl`, run `cua_repl.js_reset`. If you used `node_repl` with `@oai/sky`, run `node_repl.js_reset`.

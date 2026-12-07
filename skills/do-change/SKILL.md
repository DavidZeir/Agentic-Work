---
name: do-change
description: Makes a change or fixes a bug in a project outside planned steps, in a single session, with a short plan approved by the Director and a reviewer, leaving it ready for the Director to review. Each area has its own instructions. Invoked only by the Director.
argument-hint: "[the change, or the bug to fix]"
disable-model-invocation: true
---

> **Agentic Work Core:** If you have not loaded the core in this session yet (or you are resuming after compaction), read `../agentic-work/SKILL.md` relative to this `SKILL.md` folder first. Resolve relative paths to package resources (`../../Common/...`, `../../Programs/...`, `../../Templates/...`, `../...`, `./...`) relative to the package file that contains them (project paths like `Bases/`, `Files/`, and `Temp/` always start from the project root), and invoke every `Programs/*.mjs` by its absolute path in quotes from the project root.

# Do a Change

Change: $ARGUMENTS

If nothing was provided, ask what change to make.

Each change belongs to a single area, and each area has its own file in `../do-change/`, containing everything done in that area from start to finish:

- **`Software.md`:** When the work is in the code of a project or subproject.

Choose the area based on what the Director asks for. If it is unclear, ask. If the change mixes areas, stop and propose splitting it into one change per area. If its area does not have a file yet, stop and let the Director know.

Then read the area file in full and follow it.

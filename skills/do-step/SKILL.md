---
name: do-step
description: Executes a pending step of a project, in one or more stages, where the Leader plans, Implementers execute the stages, and reviewers review them, leaving the result ready for the Director to review. Each area has its own instructions. Invoked only by the Director.
argument-hint: "[the pending step]"
disable-model-invocation: true
---

> **Agentic Work Core:** If you have not loaded the core in this session yet (or you are resuming after compaction), read `../agentic-work/SKILL.md` relative to this `SKILL.md` folder first. Resolve relative paths to package resources (`../../Common/...`, `../../Programs/...`, `../../Templates/...`, `../...`, `./...`) relative to the package file that contains them (project paths like `Bases/`, `Files/`, and `Temp/` always start from the project root), and invoke every `Programs/*.mjs` by its absolute path in quotes from the project root.

# Do a Step

Step: $ARGUMENTS

If nothing was provided, ask which step to execute.

Each step belongs to a single area, and each area has its own file in `../do-step/`, containing everything done in that area from start to finish:

- **`Software.md`:** When the work is in the code of a project or subproject.

Choose the area based on what the step asks for in `Pending Steps.md`. If it is unclear, ask the Director. If the step mixes areas, stop and propose splitting it into one step per area using the `create-step` skill. If its area does not have a file yet, stop and let the Director know.

Then read the area file in full and follow it.

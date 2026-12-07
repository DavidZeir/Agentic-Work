---
name: do-tweak
description: Makes a tweak to a project that can be verified just by looking at it, such as copy, a color, or a value, in a single session without a plan or reviewer, leaving it ready for the Director to review. Each area has its own instructions. Invoked explicitly with /do-tweak or implicitly when the Director asks for a change in a normal conversation and the project's AGENTS.md directs following it.
argument-hint: "[the tweak]"
---

> **Implicit activation:** If the Director did not invoke you explicitly (with `/do-tweak`, `/agentic-work:do-tweak`, `$agentic-work:do-tweak`, `$do-tweak`, or from `/skills`), first check that the current project is connected (it has the `## Agentic Work` section in the current `AGENTS.md` or in the project root `AGENTS.md` referenced by a subproject). If it is not connected, stop here without loading the core or starting any setup.

> **Agentic Work Core:** If you have not loaded the core in this session yet (or you are resuming after compaction), read `../agentic-work/SKILL.md` relative to this `SKILL.md` folder first. Resolve relative paths to package resources (`../../Common/...`, `../../Programs/...`, `../../Templates/...`, `../...`, `./...`) relative to the package file that contains them (project paths like `Bases/`, `Files/`, and `Temp/` always start from the project root), and invoke every `Programs/*.mjs` by its absolute path in quotes from the project root.

# Do a Tweak

Tweak: $ARGUMENTS

If nothing was provided, ask what tweak to make.

Each tweak belongs to a single area, and each area has its own file in `../do-tweak/`, containing everything done in that area from start to finish:

- **`Software.md`:** When the work is in the code of a project or subproject.

Choose the area based on what the Director asks for. If it is unclear, ask. If the tweak mixes areas, stop and propose splitting it into one tweak per area. If its area does not have a file yet, stop and let the Director know.

Then read the area file in full and follow it.

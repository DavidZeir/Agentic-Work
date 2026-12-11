---
name: help
description: Gives a short overview of the available Agentic Work commands, suggests the next step based on the current project and invites the Director to ask about any command in more detail. Use when the Director types /help or asks what commands are available or how to get started.
---

> **Implicit activation:** If the Director did not invoke you explicitly (with `/help`, `/agentic-work:help`, `$agentic-work:help`, `$help`, or from `/skills`), first check that the current project is connected (it has the `## Agentic Work` section in the current `AGENTS.md` or in the project root `AGENTS.md` referenced by a subproject). If it is not connected, stop here without loading the core or starting any setup.

> **Agentic Work Core:** If you have not loaded the core in this session yet (or you are resuming after compaction), read `../agentic-work/SKILL.md` relative to this `SKILL.md` folder first. Resolve relative paths to package resources (`../../Common/...`, `../../Programs/...`, `../../Templates/...`, `../...`, `./...`) relative to the package file that contains them (project paths like `Bases/`, `Files/`, and `Temp/` always start from the project root), and invoke every `Programs/*.mjs` by its absolute path in quotes from the project root.

# Help

Give the Director a quick guide to the available commands, with short explanations.

## How to respond

1. **Group the commands by when to use them**, with one line per command:

   - **Get started:**
     - `/setup-project`: Set up a new or existing project with Agentic Work.
     - `/setup-subproject`: Add a separate part of the project, such as its website or app.
   - **Ideas and bases:**
     - `/include-idea`: Add an idea or decision to the bases, or remove something from the plan.
     - `/create-step`: Turn approved ideas into the next step ready to carry out.
     - `/audit-bases`: Check the bases for gaps, contradictions, or rules that have no clear home.
   - **Do the work:**
     - `/do-step`: Carry out the next pending step with planning, implementation, and review.
     - `/do-change`: Make a direct change that needs testing without going through a full step.
     - `/do-tweak`: Make a quick tweak that can be checked by looking at it, such as a bit of text or a color.
   - **Review and explore:**
     - `/review-and-fix`: Review the current changes and fix what you find.
     - `/audit-work-vs-bases`: Check whether the completed work matches the bases.
     - `/clean-tests`: Clean up or reorganize accumulated tests.
     - `/explore-brand`, `/explore-logo`, `/explore-web-design`: Explore options for a brand, logo, or web design.

2. **Include this short glossary**, with one sentence per term.

   - **Director:** You, the one who sets the goal, makes decisions, and approves the work.
   - **Bases:** Documents that describe what the project is, what has been decided, and what will be done.
   - **Skill:** Instructions the AI follows to do a task with the method, such as turning an approved idea into a step with `/create-step`.
   - **Step:** A larger batch of planned work with a clear result and criteria for checking it.
   - **Change:** A medium-sized task that needs testing, such as fixing a formula.
   - **Tweak:** A small task you can check by looking at it, such as fixing a typo.
   - **Acceptance criteria:** Conditions that must be met to mark a step complete.
   - **Verifier:** A program that automatically checks whether the work follows the project rules and passes its tests, and reports what failed.

3. **Suggest the next step based on the current project:**
   - If the folder has no `Bases/`, tell the Director they can start with `/setup-project`.
   - If `Bases/Pending Steps.md` has a pending step, mention it and suggest `/do-step`.
   - If there are no pending steps but there are ideas in `Bases/Approved Ideas.md` or `Bases/Proposed Ideas.md`, suggest `/create-step` or `/include-idea`.

4. **Invite the Director to ask a question:**
   - End with something like “Ask me about any of these commands if you want more detail or an example.”

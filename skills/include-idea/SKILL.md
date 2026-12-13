---
name: include-idea
description: Includes a new idea in the project bases, or removes something from the plan. Before writing, checks for duplicates, conflicts with past decisions or discarded ideas, and logic gaps, and proposes the simplest version that works. Use when the Director wants to add an idea to the plan, remove something from it, or save a proposal to decide later.
argument-hint: [the idea]
---

> **Implicit activation:** If the Director did not invoke you explicitly (with `/include-idea`, `/agentic-work:include-idea`, `$agentic-work:include-idea`, `$include-idea`, or from `/skills`), first check that the current project is connected (it has the `## Agentic Work` section in the current `AGENTS.md` or in the project root `AGENTS.md` referenced by a subproject). If it is not connected, stop here without loading the core or starting any setup.

> **Agentic Work Core:** If you have not loaded the core in this session yet (or you are resuming after compaction), read `../agentic-work/SKILL.md` relative to this `SKILL.md` folder first. Resolve relative paths to package resources (`../../Common/...`, `../../Programs/...`, `../../Templates/...`, `../...`, `./...`) relative to the package file that contains them (project paths like `Bases/`, `Files/`, and `Temp/` always start from the project root), and invoke every `Programs/*.mjs` by its absolute path in quotes from the project root.

# Include an Idea

Idea: $ARGUMENTS

If nothing was provided, ask which idea to include.

When receiving an idea, do not assume or ask upfront where to save it or what priority to give it. First review the bases and share what you find with the Director.

Removing something from the plan is also an idea, and goes through this same process.

## 1. Read Before Giving Feedback

- The bases live in the `Bases` folder at the project root. If it does not exist, stop and tell the Director.
- Read its index (normally `Index.md`): which document owns each topic and where everything goes.
- Read the documents related to the idea, plus `Decisions.md`, `Approved Ideas.md`, `Proposed Ideas.md`, `Pending Tasks.md`, `Discarded Ideas.md`, and `Glossary.md` if they exist.
- Search for the idea's keywords across all `.md` files in `Bases` to find related material elsewhere.
- If the idea belongs to a subproject, it is written in that subproject's folder and its owner document is also in that folder: if it changes a parent document, it is a parent idea and goes into the parent ideas list. If it contradicts the parent bases, that also counts under "Conflicts with past decisions".

## 2. Analyze and Ask

Do not make any changes yet. Reply briefly, including only what applies:

- **Idea or task?:** If it does not change the plan because it fixes something the bases already require, resolves technical debt, or is maintenance, it is not an idea but a task, and the rest of this list does not apply. If it is a one-off task, propose high, medium, or low priority based on impact and urgency. If it must repeat, propose saving it under "Recurring".
- **Already exists:** If the idea or part of it is already written, state where.
- **Conflicts with past decisions:** Which rule or decision it contradicts (D-n, document, and section).
- **Previously discarded:** If it is in `Discarded Ideas.md`, and what new reason would be needed to reopen it.
- **Gaps.** Look for contradictions within the idea and test its assumptions. Flag any risks or effects on the rest of the project that the Director needs to consider but may have overlooked. If you find a fundamental problem, give a concrete example of what could go wrong.
  - Ask specific questions about what still needs to be decided to put the idea into practice. This may include business rules, architecture, or the choice of a technical solution or service provider when the answer is not obvious. Leave technical details to the implementer when they can decide on their own.
- **Is it worth the cost?:** If the idea seems to deliver little value for what it costs to build, maintain, or undo if it turns out to be a mistake, do not accept it silently. Ask the Director specific questions about what does not add up: the cost you see and the benefit you are missing. Ask to understand why they want it and for which audience. Do not argue to convince them, because they may know something not written in the bases: through their answers, either the value becomes clear or they see the cost themselves. If after their answers they decide to proceed, continue including it without arguing again.
- **The simplest version that works:** Propose the minimal version that works without unnecessary complexity. Push back on the Director's idea if it adds unnecessary complexity.
- **Where it goes:** The owner document and section, plus what would change in the Glossary, `Decisions.md`, or `Pending Steps.md`. Use `Rationale.md` for the project's purpose and overall rationale. Keep product behavior, operations, and instructions for using technology in their own documents. Propose a new owner document and suggest its name and entry in `Index.md` whenever one of these applies:
  - A substantial new topic, such as technology, architecture, operations, or product rules, has no owner document in `Index.md`.
  - The idea falls outside the purpose of the existing documents.
  - A section in an existing document has grown enough to deserve its own file.
- **Pending steps:** If the idea creates a step or changes a pending one, do not edit steps here: once approved, the step is written or updated with `/create-step`.
- **Should it enter pending steps?:** Check `Pending Steps.md`. Does any pending step need this idea in order to be completed? If this idea is left for later, would something built in those earlier steps need to be modified? If so, explain what would have to change. If it fits an existing queued step because it touches the same area or works better together, propose adding it to that step with `/create-step` once approved. If it does not fit an existing step, but it is ready now and warrants a step of its own (due to size or grouping with other ideas or tasks), propose turning it into a step with `/create-step`. Otherwise, it stays in `Approved Ideas.md` with its priority. Explain why.

If it is a task, the Director decides its classification based on your proposal. If it is recurring, suggest a frequency when you have grounds for it.

If it is an idea, end your feedback by asking: "Do you want this to be an approved idea or a proposed idea to decide later? With what priority?" Ideas saved in `Proposed Ideas.md` or `Approved Ideas.md` carry high, medium, or low priority. The Director can decide right away, change what was suggested, or keep discussing. If they want to keep discussing, refine the idea with them and wait for their decision before writing to the bases. Before recording an idea as approved, resolve contradictions, duplicates, previously discarded items, and core logic gaps with the Director (an approved idea may keep already identified open questions, and a proposed idea may keep the question to revisit).

## 3. Write

- If the Director approved a new document, add it to the index as the owner document for its topic.
- To save a proposed idea, approve it, change its priority, reconsider it, or discard it, follow the corresponding section of `../../Common/Ideas Management.md`.
- Any important new concept that is not obvious goes into `Glossary.md`.
- Save each task as described in `../../Common/Tasks Management.md`.
- Use the Glossary terms and the style of the documents: plain, concrete, and concise language.

## 4. Close

- Search for the keywords again across all documents in `Bases`, and fix anything that became contradicted or outdated.
- Check the bases' references as described in "Check references" in `../../Common/Bases Management.md`.
- Summarize in a few lines what changed and in which files.

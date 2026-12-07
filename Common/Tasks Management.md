# Tasks Management

How tasks in `Pending Tasks.md` are saved and completed, and how completed one-off tasks move to `Completed Tasks.md`. `include-idea` follows this when saving a task, as does any session that completes one. Each document's format is defined in its template.

## All tasks

- Each task belongs in a single section of `Pending Tasks.md`.
- To record a task, the AI asks only for the missing details.
- If a task depends on something, note what it is waiting on.
- Recording a task does not create an entry in `Decisions.md`.
- Whoever completes a task says so, and their word is enough: the AI records their name as described in "Project members" in `Contacts Management.md`.

## One-off tasks

They go in the section for their priority: high, medium, or low. A task included in a step leaves `Pending Tasks.md`, because from that point on it is part of the step. Only one-off tasks can enter a step.

When completed, the task leaves `Pending Tasks.md` and moves to the top of the list in `Completed Tasks.md` as it was, with its closing line: the date, who completed it, and what was done, if worth noting. A completed task is a historical record: its content is not edited. Only its links are updated if their target is renamed or deleted.

## Recurring tasks

They go in the "Recurring" section. Each one states how often it repeats, along with the date and name of who did it last. If it has not been done yet, it carries the target date for the first time.

When completed, the task stays in `Pending Tasks.md`, and its date and name are updated. That date and its frequency determine when it is due next.

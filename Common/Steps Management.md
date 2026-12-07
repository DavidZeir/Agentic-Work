# Steps Management

How a step's open items are resolved, how its acceptance criteria are checked off, and how it is closed. `do-step` follows this when starting and closing a step, as does any session that checks off a criterion (such as when someone reports that something has been completed). Steps are created and edited with `/create-step`. The format of a step and its check-off marks are defined in `Pending Steps.md`.

## To be defined

If a decision is missing before a step can be carried out, it is noted only in that step, under its "To be defined" section. Before writing the step's plan, resolve it with the Director using `/include-idea`, which writes each answer where it belongs and removes the note.

## Checking off a criterion

A criterion the AI cannot verify (such as something happening in a warehouse) is confirmed by the person named in the criterion or, if none is named, by the Director. Their word is enough: the AI records what they reported along with their name, as described in "Project members" in `Contacts Management.md`. If the AI sees that the person confirming is not the one named in the criterion (for example, from the session's git user), it points that out before checking it off.

A criterion verified by the AI includes how it was verified in its mark.

If a criterion is met while the step is still open (for example, while another criterion waits on someone), check it off beneath it with the date, who verified it, and how. When all criteria are verified at once (such as with software acceptance tests), the step is closed without checking them off one by one, and its closing line states who verified it and how.

## Closing a step

When the step meets all its criteria, move it in full, with its marks, from `Pending Steps.md` to the top of the list in `Completed Steps.md`, and add its closing line with today's date, who closed it, and how it was verified:

```
**Completed on YYYY-MM-DD:** Verified by the AI: acceptance tests passed in the Full Verifier. See the [summary](link to step summary).
**Completed on YYYY-MM-DD:** Closed by the AI, with all criteria checked off. The last one was confirmed by [their name].
**Completed on YYYY-MM-DD:** Confirmed by [their name]: [what they reported].
```

In software, the line links to the step's summary in `History/`. Update any citations that pointed to its old section. The specification stays in its owner document.

If a criterion confirmed by a person is still pending, the step is not finished yet: check off the ones already met, leave it in `Pending Steps.md`, and tell the Director which one is left and who confirms it.

A completed step is a historical record: its content is not edited. Only its references are updated if an owner document changes its name or section.

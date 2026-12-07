# Decisions Management

How decisions in a project's bases are written, numbered, corrected, and changed. `Ideas Management.md` and `setup-subproject` follow this when recording a decision, as does any session that edits `Decisions.md`. The format of each decision and its status marks are defined in `Decisions.md`.

## Writing a decision

Record in `Decisions.md` only what changes a project's bases, whether in an owner document or in `Discarded Ideas.md`. Typos and wording edits are fixed without recording a decision.

Write each entry on a single line. Start with a headline stating what was decided in the present tense as a rule. Omit the approval process, the idea's priority, and the story of how the decision was reached. Add the core reason in a few words if it is not obvious, and end with the arrow `→` pointing to the corresponding document and section, such as `"Section Name" in \`File.md\``.

Leave specification details and full discard reasoning in the documents specified by `Ideas Management.md`. If any detail is missing, add it to the appropriate document. That way the Director can scan every decision at a glance and the log that `include-idea` reads in full stays brief.

- **Approved idea or active rule:** Link to the owner document and its section, even while the specification is still in `Approved Ideas.md`. That way the link keeps working once the idea is moved. The specification is stored and moved as described in `Ideas Management.md`.
- **Discarded idea:** Link to `"Section Name" in \`Discarded Ideas.md\``, leaving only a brief summary of the reason in `Decisions.md` without duplicating the full explanation.

## Numbering a decision

Each decision takes the next number in its folder, without reusing numbers or adding leading zeros: D-1, D-2, and so on in the project's bases, and D with the subproject's letter in a subproject folder (such as DA-1), so they never collide. The subproject's `Index.md` specifies its letter.

## Correcting an unpushed decision

As long as a decision has not been pushed, you can edit it directly in the same entry, even if the Director already staged or committed it. If there are multiple unpushed entries about the same thing, combine them and update their references. If renumbering is needed, only change the numbers of unpushed decisions.

## Changing a decision that was already pushed

A decision that has already been pushed is part of the record, because others may have read or cited it by number. If it changes, keep the original entry and add a new one with the next number. Indicate in the new entry whether it "Replaces D-n", "Modifies D-n", or "Extends D-n". Update the owner document and mark the original entry accordingly:

- *[Replaced by D-n]*: No longer valid. Can be skipped.
- *[Modified by D-n]*: Valid, except for what that other decision changed.
- *[Extended by D-n]*: Valid in full. That other decision adds detail.

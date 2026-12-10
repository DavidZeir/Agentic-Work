# Ideas Management

The Director chooses an idea's destination after discussing it with the AI. Proposed and approved ideas are saved with the priority the Director chooses: high, medium, or low. If priority is missing when saving, ask for it.

## Saving a proposed idea

Describe the proposal in `Proposed Ideas.md` with the context the Director will need to pick it back up. If they mentioned a question or doubt, record it. Include options that remain open and any data or arguments that help choose, when available.

If the idea is already listed there, update that same entry with the changes the Director indicates. Saving a new idea in this file changes nothing else in the bases: it does not create a decision, a reference in the owner document, or a Glossary entry.

## Approving an idea

When the Director approves an idea, save it in `Approved Ideas.md`. Write the specification in the present tense, as if the idea were already implemented. Before saving it, reread it as someone consulting the owner document without knowing the conversation would read it. Apply the same standard when writing directly into the owner document.

- Describe how the approved result works. Remove comparisons with the previous version and with alternatives the Director did not choose.
- Keep the measurements, formulas, and conditions that define the result. Omit the measurements, calculations, and tests that were only used to choose it.
- Omit what the bases already state, reminders of what stays the same, and observations that do not change the result.
- If the Director gave a reason for choosing that solution, capture it in one sentence.
- If implementing the idea requires a temporary note that does not belong in the final document, such as how things worked before or how to migrate them, add it at the end in a blockquote labeled `> **For implementing this idea only:** ...`.

In the `Approved Ideas.md` entry, also note why it can wait and `**Where it will live:**` `"Section Name" in \`File.md\`` (the owner document and section where it will be placed). Include only questions that remained open in the conversation. Approved ideas are part of the design, and the project can function while they wait to be implemented.

Record in `Decisions.md` what the idea decides, as described in `Decisions Management.md`. In the owner document, leave a single reference, such as `See the approved idea "Short name" in \`Approved Ideas.md\``.

If what was approved is already implemented (such as something found by `/audit-work-vs-bases`), or if writing it into the bases is all the idea asks for, write it directly into its owner document without going through `Approved Ideas.md`.

If it came from `Proposed Ideas.md`, remove its entry from that file. If the Director approves a previously discarded idea, remove its entry from `Discarded Ideas.md` and update the earlier decision as described in `Decisions Management.md`.

## Changing priority

If the Director only changes the priority, move the entry to the corresponding section in the same file. In `Proposed Ideas.md`, priority indicates when to revisit the idea. In `Approved Ideas.md`, it helps choose which one to tackle first.

## When an idea leaves Approved Ideas

Moving an idea means transferring it to its owner document:

- In the owner document, replace the reference with the entry's specification, adjusted as needed to fit its place in the document. Leave out any `> **For implementing this idea only:** ...` blocks.
- Other bases documents link to the owner document instead of repeating the specification.
- Remove the entry from `Approved Ideas.md`.
- The decision written when the idea was approved stays unchanged in `Decisions.md`, and no new decision is added for the move.

If only part of the idea leaves (for example, when only that part enters a step), move that part, keep the entry in `Approved Ideas.md` with what remains, and have the owner document keep the reference to the pending part alongside what was moved.

### Turning it into a step

When an approved idea's turn comes and it makes sense to do it as a step (because of its size or because it goes together with other ideas or tasks), the Director turns it into one or more steps with `/create-step`, or adds it to a step already in the queue. `/create-step` writes the steps in `Pending Steps.md` with their approval and moves the idea to its owner document.

### Implementing it

When the Director asks to implement it (such as with `/do-change` or `/do-tweak` in software), the idea remains in `Approved Ideas.md` while it is being implemented. If the idea has open questions, conflicts with the current bases, or requires changing what was approved during implementation, stop without touching the work and resolve it with the Director following `/include-idea` in that same session. Only continue if the Director approves implementing it now and it still fits that path. Once the idea is implemented, perform the move, check citations as described in "Checking citations" in `./Bases Management.md`, and present the bases together with the work to the Director.

### Reconsidering it

If the Director calls the approval of an idea back into question, move the idea from `Approved Ideas.md` to `Proposed Ideas.md` with the question they want to resolve and the priority for revisiting it. Remove the reference from the owner document and update the earlier approval as described in `Decisions Management.md` so it no longer appears as active.

## Discarding an idea

When the Director discards an idea after discussing it thoroughly, record the entry with the full rationale in `Discarded Ideas.md`, citing the decision number, and record the decision briefly in `Decisions.md` as described in `Decisions Management.md`, linking to that entry without repeating the full argument, even if the idea was never approved. Neither file should include minor ideas, things rejected without real discussion, or alternatives only proposed by the AI or mentioned in passing. If the Director approves another idea instead, follow "Approving an idea".

- If it was in `Proposed Ideas.md`, remove its entry when discarding it.
- If it was approved, remove its entry from `Approved Ideas.md` and the references pointing to it. Update the earlier approval as described in `Decisions Management.md`.
- If it was already specified, remove the discarded content from the owner document and from documents linking to it, and update the earlier decision.

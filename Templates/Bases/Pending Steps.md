# Pending Steps

This document lists the step in progress, if any, and the upcoming steps of the project, in the order they will be carried out. A step enters here via `/create-step`, when its turn arrives and it has its acceptance criteria. Ideas whose turn has not come yet stay in `Approved Ideas.md`, with their priority. Completed steps are in [Completed Steps](Completed%20Steps.md).

Step numbers continue from `Completed Steps.md`, without repeating any. Each step has this format:

```
## 1. Step name

**What is being built:** What the step delivers in a short text, and references to the location of each included idea in its owning document. Any tasks it includes are written out here in full.

**Done when:**

- An acceptance criterion, with a condition and a result, as in "When [condition], [result]". If a specific person must confirm it, state it at the end, as in "Confirmed by Ruben".
- Another criterion, with the same format.

**Needs definition:** Decisions still to be made before writing the plan for this step. If there are none, omit this line.

**Why here:** The reason for its place in the order.
```

If a criterion is met while the step is still open, such as when another criterion is waiting on a person, mark it underneath with the date, who verified it, and how:

```
- When the boxes arrive, each shirt has the approved label and its size marked. Confirmed by Ruben.
  **Met on YYYY-MM-DD:** Confirmed by [their name]: [what they reported].
- When the invoice arrives, it matches the quote.
  **Met on YYYY-MM-DD:** Verified by the AI: [how it verified it].
```

The rules for resolving what needs definition, marking criteria, and closing a step are in the common file "Steps Management" of Agentic Work.

# Include Idea

A project's Bases are built and maintained through conversation with AI. New ideas go through `/include-idea` ([skills/include-idea/SKILL.md](../skills/include-idea/SKILL.md)), wherever they come from: the Director, what the Principal Reviewer finds in Bases, or a difference between existing Work and Bases. Its diagram is `Include Idea.html`.

Bases always stay under the Director's control, because a mistake in them costs more than a mistake in Work. Flawed Work can be redone until it matches Bases, whereas a poorly included idea damages every piece of Work that follows.

1. **Design in the Director's head:** Without AI, using their own reasoning.

2. **Bases:** Conversational validation and authoring of the Bases `.md` files with a very high-intelligence AI (with access to the Work if it is a migration) acting as a critical counterpart to validate design, feasibility, possible logic gaps, and unplanned omissions.

   It is critical in two distinct ways:

   - **Firm on logic:** Contradictions, repetitions, already-discarded ideas, and deep logic gaps are resolved before approving the idea, because otherwise they damage Bases. An approved idea may still keep already-identified open questions (and a proposed idea, the question to revisit later).
   - **More flexible on idea value:** If an idea seems to deliver little value for what it costs to build and maintain, it challenges it once with concrete questions and then respects whatever the Director decides, because what gets built is the Director's call.

   Bases describe in clear, polished human language what the project already is and what is planned (plan, architecture, design, and preliminary solutions to potential implementation problems), without unnecessary technical detail, except when a technical solution or provider would not be obvious to Implementers. They live in the `Bases` folder at the project root, inside git, so the Director approves every change by reviewing its diff (the public copy of the code leaves it out).

3. **Audit Bases:** With a second AI from another company as an independent opinion (Principal Reviewer), opening a session in its own app at the project root and running `/audit-bases` ([skills/audit-bases/SKILL.md](../skills/audit-bases/SKILL.md)). The Director resolves each finding one by one in that same session, and whatever they decide to include enters through `/include-idea`. This step is not automated because Bases must always remain under the Director's direct control.

4. **New Ideas:** `/include-idea` analyzes the idea against all of Bases before writing. From there, the Director can keep discussing, approve it, leave it as proposed, discard it, or classify it as a task (choosing priority if it is an approved idea, a proposed idea, or a one-off task). The AI records what applies following `../Common/Ideas Management.md`, `../Common/Decisions Management.md`, and `../Common/Tasks Management.md`.

5. **Audit Work against Bases:** Once the project has existing Work, it is also compared against Bases to catch drift (with `/audit-work-vs-bases`, [skills/audit-work-vs-bases/SKILL.md](../skills/audit-work-vs-bases/SKILL.md)). It is worth running before a major Step, after many Changes, or when resuming an idle project.

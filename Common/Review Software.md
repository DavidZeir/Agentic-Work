# Review Software

Complements `./Reviewers.md` with software-specific criteria: both are sent together in every prompt to a software reviewer, as described in `./Call Reviewers.md`.

## What to look for as Stage, Gate, Final, or Ad-hoc Reviewer

- Bugs and regressions in business logic.
- Whether the code makes sense and whether the business logic is well integrated with the rest of the repository.
- Bugs and performance issues.
- Security issues: exposed keys or data, unvalidated inputs, or excessive permissions.
- Comments that contradict the code: they can indicate that the logic drifted from what was required.
- Suspicious, questionable, or unnecessarily complicated code.
- Leftover code: anything the change left unused, redundant functions, commented-out code, and "just in case" code for unlikely cases (such as fallback paths for failures that do not happen, unnecessary backward compatibility, or options nobody uses).
- Complex business or technical logic that lacks a comment explaining it, as required by the commenting rules in `AGENTS.md`.
- Redundant tests: multiple tests checking the same rule with similar examples, or tests checking internal implementation details instead of the outputs the code delivers.
- If the change touches the interface: anything that deviates from `Design.md` (if the bases include one), such as a color, a font, or copy with a different tone.

## Software-specific roles

- **Test Reviewer:** You review the acceptance tests before stages begin. You receive the step's acceptance criteria, its main plan, and its tests. Look for and report:
  - Criteria missing a test (except those no program can verify because the AI checks them or a person confirms them), and tests that do not come from any criterion.
  - Tests that check how the code is built internally instead of what the step must achieve, because they lock the Implementer into a specific design.
  - Tests that depend on timing or the network and sometimes fail without reason.
  - Tests that decide business rules not stated in the criteria or the plan.

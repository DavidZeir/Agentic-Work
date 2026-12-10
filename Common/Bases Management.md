# Bases Management

How a project's bases are updated when a change warrants it, and how skills check that their citations are valid.

## Updating the bases

When a change or work review affects the bases (without coming from `Approved Ideas.md`, which follows "Implementing it" in `Ideas Management.md`), evaluate whether it warrants updating them and whether there are any conflicts:

- **Do not touch the bases:** If the change fixes a typo, fixes a bug that violated what the bases already specify, or adjusts a minor detail the bases do not pin down, such as moving something by 2 px.
- **Check for conflicts and open questions:** Search `Bases/` for the change's keywords (including related owner documents, `Decisions.md`, `Discarded Ideas.md`, and open questions). If the change contradicts a rule or decision, revives something from `Discarded Ideas.md`, or has open questions on the topic, do not edit the bases on your own: resolve it with the Director through `/include-idea`, as instructed by the skill.
- **If updating the bases is warranted and there are no conflicts or open questions:** For example, because it changes a business rule, a user flow, or a value that lives or belongs in an owner document such as `Design.md`. Update what is missing in the owner document and, separately, if a decision not yet recorded should be logged, add it to `Decisions.md` as described in `./Decisions Management.md`. If the change introduces a topic without a clear owner document, or goes beyond the purpose of the current file, ask the Director through `/include-idea` to create an owner document and list it in `Index.md`. Keep those details out of `Rationale.md` and `Design.md` unless they belong there. Then check citations as described in "Checking citations" below.
- **Values checked by the Verifier:** If the project has a Verifier and the change adds or modifies a value that the Verifier compares against the code, such as a row in `Design.md`, make sure the code and the bases are updated together and that the Full Verifier passes with that change.

## Checking citations

This is how an Agentic Work skill checks that a project's bases are properly cited: that every link and referenced document exists, that every cited section exists in its document, that every index lists the documents in its folder, and that every idea in an `Approved Ideas.md` file has its citation in its owner document. It also checks subproject folders. It does not judge what the documents say, because skills handle that.

From the project root (resolving `../Programs/Bases/Check.mjs` to its absolute path relative to this file, without changing directories), run this program:

```
node "<absolute path to ../Programs/Bases/Check.mjs>"
```

- **If it exits with code 1:** It lists every broken citation with its document and line number. If your skill modified the bases, fix the ones broken by your change. Show all other broken citations to the Director without fixing them, because every change to the bases goes through the Director. The only exceptions are `audit-bases` and `audit-work-vs-bases`, which may fix broken citations in their mechanical loop when the correct target is unambiguous, always leaving any ambiguous citation or one with multiple possible targets for the Director.
- **If it exits with code 0:** All citations are valid, and it prints how many it checked. Continue with what your skill asks.
- **If it warns that double brackets remain:** That is not an error and does not change the exit code. Those are parts of the bases not yet filled in. If your skill needs them, fill them in with the Director as described in `./Fill Templates.md`.

# Do Change

For fixes and small changes in a software project that fall outside planned Steps but still need testing, use `/do-change`. It works like a single-Stage Step, in one session acting as both Leader and Implementer. Its diagram is `Do Change.html`, and the complete operational software procedure is in [skills/do-change/Software.md](../skills/do-change/Software.md).

The general rationale for how the workflow operates is in `Do Step.md`. Here are only the differences specific to a Change and why they exist:

- **Short plan without Plan Reviewer:** The plan is not split into Stages and goes straight to the Director if the approval stop is enabled (without going through the Principal Reviewer).
- **Single session, no branch or worktree:** The session works directly on the main branch and never stages or commits anything, because staging belongs to the Director. That way it can work even when the Director already has staged changes (such as a Step still under review), though not when there are unstaged changes, since the Change's edits must stand alone for review at the end.
- **No acceptance tests or twin tests:** When fixing a bug, the first test it writes is the one that catches the bug and confirms it fails before fixing it. There are no twin tests because the same session that wrote the code would be writing them.
- **Direct Full Verifier and Stage Reviewer only:** It runs the Full Verifier when finishing the code (instead of the Light Verifier) because there is no subsequent integrated review to run it, and it goes only through the Stage Reviewer. There is no code tour or merge either.
- **Boundary and Bases check:** Before planning, it applies the `/include-idea` analysis against Bases to save a separate session without letting them fall out of date. If the Change does not fit this path or needs to resolve something with the Director in Bases, it stops without touching code so it can be routed through the right path (the conditions, exits, and timing for updating Bases are in [skills/do-change/Software.md](../skills/do-change/Software.md)).
- **Learnings on escaped bugs:** When fixing a bug that escaped a previous Step or Change, the summary's learnings point out which project safeguard (linter rule, structure rule, test, or Base) would have prevented that class of bug.

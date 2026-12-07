# Do a Software Tweak

The Director chose this track (or asked for a code change in normal conversation) because the work looks like a tweak, so it skips almost everything from a full change: no plan, no new tests, no reviewer, no summary, and only the Light Verifier. Your job is to do it, stopping only if it turns out to be larger or riskier than it seemed. The session is open at the project root, and you work directly on the main branch. Never stage or commit anything: staging belongs to the Director.

If this skill was activated implicitly (because the Director asked to change code without invoking another skill), let them know at the start in one short sentence, such as "I will do this with `/do-tweak`, on top of your current changes."

## 1. Before starting

Check that the folder is on the main branch. If there are already unstaged or staged changes, do not touch them or alter anything unrelated to this tweak.

If the tweak implements an idea from `Approved Ideas.md`, read "When an idea leaves Approved Ideas" and its "Implementing it" section in `../../Common/Ideas Management.md` now and follow them: they specify what to check before starting and how to update the bases when done.

## 2. The boundary

A tweak is small and can be verified just by looking at it. Do not restrict it by type: it can be copy, a style, a value, a name, or a few lines of code. Do not over-investigate to see whether it fits: what you see as you do it is enough. If you see that a test checks what you are about to change, ask the Director whether to update it too.

If the work does not fit this track, stop without changing anything, tell the Director why, and propose the right track. If it grows along the way, stop and notify them as well:

- **`/do-change`:** If a new test is needed, if it touches security, or if it is a medium change (such as new logic spread across several files).
- **`/include-idea`:** If it touches the database or architecture, or if it is a large change (such as adding a complete new feature). From there you decide whether it becomes a task or moves on to `/create-step` and `/do-step`.

## 3. The tweak

Make the tweak and run the linter's auto-fix only on the files you touched, so nothing else changes.

## 4. Verification

Reread what you changed with `git diff` (if there were already unstaged changes, review only the lines you touched) and verify that it does what the Director asked and nothing else. Then, if the project has a Verifier, run the Light Verifier (its type checks and light tests catch what visual inspection misses, such as an old name left behind in another file). If it does not have a Verifier yet but has tests, run the project's tests. In either case, fix until it passes: if something fails that your tweak did not touch, notify the Director instead of fixing it, and if it still fails after 3 rounds, stop and notify them too. Do not run the Full Verifier.

## 5. Finishing up

Tell the Director in a few lines which files you changed, the verification result, and where to look at the tweak. If the tweak touches logic, state which lines deserve a closer look. Do not write a summary or leave anything in `History/`.

End your message with this notice once per session (omit it on subsequent tweaks in the same conversation):

> **Review this tweak before committing it.** It was not reviewed as thoroughly as `/do-step` or `/do-change`: no reviewer looked at it, it adds no new tests, and [only the Light Verifier ran / only the project's tests ran / no automated tests ran, whichever applied]. After several tweaks, you can stage the changes and run `/review-and-fix`.

# Do Tweak

For small work in a software project that can be verified at a glance (a piece of copy, a style, a value, a name, or a few lines of code), use `/do-tweak`, in a single session and directly on the main branch. It also activates implicitly when the Director asks to change code in a normal conversation without invoking another skill (per `Templates/Project Agents.md`), so no ad-hoc change goes out without checking its boundary or running the Light Verifier.

Its diagram is `Do Tweak.html`. Each Tweak covers a single area, and the software operational procedure is in [skills/do-tweak/SKILL.md](../skills/do-tweak/SKILL.md) and [skills/do-tweak/Software.md](../skills/do-tweak/Software.md). By default, when invoked explicitly by the Director, it requires no unstaged changes so the Tweak can be reviewed in isolation. In implicit mode it works on top of current changes so tweaks can be chained in conversation without staging the first one.

## Why it skips almost everything

A Tweak does not check preferences, has no plan, new tests, reviewer, Full Verifier, or summary, and leaves nothing in `History/` or `Metrics.csv`. It only reads Bases when the Director asks to implement an idea from `Approved Ideas.md`. It can skip all of that because the Director chooses this path (or starts from a conversation where the boundary stops any larger or riskier work) and takes direct responsibility for reviewing a few lines. If a Tweak contradicts Bases, it is caught by the Director during review, by `/review-and-fix` after several tweaks, or by `/audit-work-vs-bases`.

## Why it runs only the Light Verifier

A Tweak is not always UI-only: changing a name, a value, or a few lines of code can break exactly what the Light Verifier checks, namely types or light tests, and type-checking is what confirms no stale name was left in another file. It skips the Full Verifier to stay fast. Whatever the Light Verifier skips, such as a UI test expecting old copy, is caught by the next Step or Change, which runs the Full Verifier before starting.

## The risk

The risk is that this path, being the default in normal conversation on workflow projects, becomes the comfortable shortcut and lets trickier work slip through without tests or review. It is kept in check by the boundary (which avoids extra digging, since digging would outweigh the Tweak, yet stops as soon as something does not fit), the Director's review, and closing with `/review-and-fix` after several tweaks.

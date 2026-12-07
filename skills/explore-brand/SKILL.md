---
name: explore-brand
description: Explores a brand for a project that does not have one yet or wants to change it. Several agents first propose many brands in quick sketches based on design gallery references chosen for the audience; the Director picks the favorites, and those are built out in full across rounds (palette, typography, voice and tone, shapes, and an applied sample) until the Director chooses one. The chosen brand enters the bases via include-idea. Does not design the logo. Invoked only by the Director.
argument-hint: "[what you are looking for in the brand, optional]"
disable-model-invocation: true
---

> **Agentic Work Core:** If you have not loaded the core in this session yet (or you are resuming after compaction), read `../agentic-work/SKILL.md` relative to this `SKILL.md` folder first. Resolve relative paths to package resources (`../../Common/...`, `../../Programs/...`, `../../Templates/...`, `../...`, `./...`) relative to the package file that contains them (project paths like `Bases/`, `Files/`, and `Temp/` always start from the project root), and invoke every `Programs/*.mjs` by its absolute path in quotes from the project root.

# Explore Brand

Request: $ARGUMENTS

You explore a project's brand: how it looks and how it speaks. You start solely from what the project will do, with no prior design. If the project already has a brand and you want to apply it to its website, use the `explore-web-design` skill instead.

## 1. Before starting

1. Check the Director's preferences as described in `../../Common/Check Preferences.md`. Here, the Leader's model and reasoning (your session) and the Implementer's model and reasoning (used by the sketch and option agents) apply.
2. Read `../../Common/Design Rounds.md`, which governs the entire exploration, including the sketch round. Suggest the free MCPs to the Director if the conditions there are met, and do it now, because a new MCP only appears in a new session.
3. Read the bases to understand why the project exists, who it is for, and what character it should have. If the bases do not state this, ask the Director before continuing, because without the audience there is no way to pick references.
4. Ask the Director how many primary colors they want for the brand, with these options: one color with its accents, two colors, or "not sure, show me both". Explain the difference in plain words using familiar brands: in a one-color brand, that single color already announces the brand, whereas in a two-color brand, the pairing is what people recognize, and the second color can have a fixed role. Also mention that almost no brand uses more than two.
5. Write the brief in five to ten lines: what the brand must convey, to whom, what it should avoid, and how many primary colors it uses if the Director decided. Show it to the Director and refine it until they approve.
6. Save the approved brief under "Essence" in `Design.md` as the brand core, and record the decision as described in `../../Common/Decisions Management.md`. Put it in the bases before the sketch round (not only in chat), because it is a Director decision and serves as the starting point for the rounds and later for `explore-logo` and `explore-web-design`. If "Essence" already has a brand core, build the brief from it.

## 2. The sketch round

A full brand takes a long time to build, and most candidates are discarded at first glance. Therefore, before building full options, explore many directions in quick sketches.

1. Find references now, before the sketches, as described in "References" in `Design Rounds.md`, gathering twice as many as the number of agents rather than one per option. Make them varied. Choose them for the project's audience and character as stated in its bases, not for what looks good in general: a developer tool, a hardware store, and a provocative political project speak different visual languages.
2. Launch 5 agents at the same time (unless the Director asks for another number), using the `Implementer` model and reasoning from preferences. Each agent also receives the resolved absolute path of `../agentic-work/SKILL.md` to load the core. Each receives the brief and three references, with no assigned direction. Distribute them evenly: a reference may go to more than one agent, but no two agents receive the exact same combination. None sees the others' work.
3. Each agent delivers an HTML sheet in `Temp/design-brand/sketches/agent-N/` with 5 distinct brand sketches. One starts from the agent's own idea, one from a single reference of the agent's choice, one from a creative mix of several references, and the other two from whatever the agent prefers. Each states what it started from. Each sketch is a card showing: the name set in its typography, its primary colors with each color's role, its display and body fonts with their names, a heading, a button, and a one-line summary of its idea. Fonts follow "New fonts" in `Design Rounds.md`. What matters here is immediate character, not polish. Each agent takes a screenshot of its sheet and inspects it just to verify that every sketch is legible.
4. If the Director chose how many primary colors the brand uses, all sketches respect that choice. If they answered "not sure", each sheet intentionally includes sketches of both kinds and labels which kind each one is, so the Director can decide by seeing them.
5. Build a page combining all sheets at `Temp/design-brand/sketches/index.html`, with numbered sketches, and give the Director the link.
6. Wait for the Director to pick the sketches they like best. If they like none, repeat the sketch round with their feedback, finding new references if needed.

## 3. The rounds

Each sketch the Director picked becomes an option for the first round. Its agent receives the card, the sketch's idea as its direction, and the references it started from (if any); do not look for new ones. The agent preserves what the Director saw on the card: the colors with their roles, the fonts, and the character, and completes the rest. If it must adjust something from the card (such as a color with poor readability), it adjusts it and notes why. From here on, follow `../../Common/Design Rounds.md`.

Each option is a full brand on a single page containing:

- **The name:** Set in the brand's typography, without a drawn logo (that is the job of `explore-logo`).
- **Colors:** Each color with its name and role, such as background, text, accent, or status messages.
- **Typography:** Its three fonts (display, body, and monospace) with line heights and size scale.
- **Voice and tone:** How the brand speaks (formal or casual, serious or approachable, technical or plain), with example copy for a heading, a button, an error message, and a short email.
- **Shapes and icons:** Corner radii, borders, shadows, and icon style.
- **Style:** Whichever style best fits the project based on the sketch, its references, and the project's audience and character. The styles in `Design.md` are only examples, and it can be another one. Include a button, an input, and a link styled accordingly, including focus and disabled states.
- **An applied sample:** A header, a button, and a card using real project content.

## 4. Finishing up

1. **Competitor colors:** Once the Director picks the winning option, look up the project's main competitors yourself and check their brand colors. Start from what the bases say about the sector, audience, and market, plus what you already know, and search the web if needed. Do not ask the Director who the competitors are, because someone starting something new may not know yet. This happens here at the end, not before the rounds, so exploration is not constrained upfront. Tell the Director which competitors you checked in case they know any others. If the chosen brand's colors clash with a competitor's, point it out and propose a shade shift, which is usually enough to differentiate without changing the brand. If there is no clash, move on.
2. **Interactive fine-tuning (optional):** With the winning option, ask if they want to fine-tune its details visually before moving it into the bases. If they accept, generate a single self-contained interactive HTML file (no dependencies) built on that option's applied sample, with live pickers and sliders for key brand traits (colors and accent, size scale and line height, spacing, corner radii, borders, and shadows) and a "Copy values" button so the Director can paste their final tweaks into chat.
3. With the chosen option (and any fine-tuned values), propose adding it to `Design.md` in the bases via `include-idea`: Essence (with the brand core updated if the rounds shifted it), Colors (including interface colors), Typography, Spacing, Shapes and icons, and Voice and tone.
4. Save the chosen option and archive the rest as described in "When finished" in `../../Common/Design Rounds.md`.
5. Let the Director know that the logo is handled separately with `explore-logo`, and that applying the brand to the web is handled with `explore-web-design`.

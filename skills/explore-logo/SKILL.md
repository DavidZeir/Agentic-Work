---
name: explore-logo
description: Explores a project's logo in rounds based on its brand in Design.md. Several agents first propose many concepts in quick sketches; the Director picks the favorites, and those are drawn in clean SVG with a test sheet (inspecting their own screenshots before delivery) until the Director chooses one, with optional interactive fine-tuning before saving it to Design.md via include-idea. Invoked only by the Director.
argument-hint: "[what you are looking for in the logo, optional]"
disable-model-invocation: true
---

> **Agentic Work Core:** If you have not loaded the core in this session yet (or you are resuming after compaction), read `../agentic-work/SKILL.md` relative to this `SKILL.md` folder first. Resolve relative paths to package resources (`../../Common/...`, `../../Programs/...`, `../../Templates/...`, `../...`, `./...`) relative to the package file that contains them (project paths like `Bases/`, `Files/`, and `Temp/` always start from the project root), and invoke every `Programs/*.mjs` by its absolute path in quotes from the project root.

# Explore Logo

Request: $ARGUMENTS

You explore a project's logo in rounds based on its brand in `Design.md`. If the project does not have a brand yet, suggest starting with `explore-brand` (though you can proceed if the Director prefers to define the logo first).

## 1. Before starting

1. Check the Director's preferences as described in `../../Common/Check Preferences.md`. Here, the Leader's model and reasoning (your session) and the Implementer's model and reasoning (the sketch and option agents) apply.
2. Read `../../Common/Design Rounds.md`, which governs the entire exploration, including the sketch round.
3. Read `Rationale.md` (why the project exists and who it is for) and `Design.md` (essence, colors, typography, shapes, and character). If the project already has a current logo (or text in the "Logo" section of `Design.md`), ask the Director whether they want to build on it or start from scratch. If they choose to start from scratch, omit the "Logo" section, the old logo files, and the font used to set the name (including wherever `Design.md` lists it as the brand typeface) when passing context to the round agents, so each agent can propose a different one.
4. Ask the Director anything not already stated in the request:
   - **Format:** Symbol only (brandmark), symbol plus name (combination mark), monogram (initials), wordmark only, or testing multiple formats in the sketch round.
   - **Direction and boundaries:** Whether they want geometric/minimalist, typographic, or illustrative/organic, and which cliches or symbols to avoid.
5. Write the brief in five to ten lines (what the logo should communicate, for whom, format, and what to avoid). Show it to the Director and wait for approval.

## 2. The sketch round

A logo is first and foremost an idea. Therefore, before drawing any logo seriously, explore many concepts in quick sketches.

1. Launch 5 agents at the same time (unless the Director asks for another number), using the `Implementer` model and reasoning from preferences. Each agent also receives the resolved absolute path of `../agentic-work/SKILL.md` to load the core. Each receives the brief and the relevant parts of `Design.md`, and works freely: do not assign a direction, visual device, or reference. None sees the others' work.
2. Each agent delivers an HTML sheet in `Temp/design-logo/sketches/agent-N/` with 10 distinct SVG concept sketches, quick and unpolished, each with a one-line summary of its idea. What matters here is the idea, not the finish. Each agent takes a screenshot of its sheet and inspects it just to verify that every sketch is clear.
3. Build a page combining all sheets at `Temp/design-logo/sketches/index.html`, with numbered sketches, and give the Director the link. Also give them a list of the concepts with how many times each one appeared.
4. Wait for the Director to pick the sketches they like best. If they like none, repeat the sketch round with their feedback.

## 3. Drawing rounds

Each sketch the Director picked becomes an option for the first round, with its idea as its direction. From here on, follow `../../Common/Design Rounds.md`. In addition to the brand sources in that file, use these free logo references:

- **[Logobook](https://logobook.com/):** Archive of black-and-white symbols and marks organized by shape, letter, nature, and industry (pure geometry without distractions).
- **[Logosystem](https://logosystem.co/):** Contemporary library filterable by type (symbol, monogram, wordmark), style, color, and industry.
- **[Logo Design Love](https://www.logodesignlove.com/):** Real logo design case studies explaining the concept and decisions.
- **[Brand Archive](https://brandarchive.xyz/):** Repository of brands and logos seen in real applications (web, print, and palette).
- **[Logopond](https://logopond.com/):** Open gallery with wide variety of contemporary concepts (useful for exploring ideas, filtering quality with judgment).

Each option is built by its agent:

- **Clean native SVG:** Write the logo in pure SVG with an explicit `viewBox` on an orderly grid, clean geometry, and few nodes (`logo.svg`, plus `logo-icon.svg` only if it has a standalone symbol). If the brief calls for a complex organic illustration that does not turn out well in hand-written SVG, notify the Director to decide whether to generate it as an image and vectorize it separately (for example, with `vtracer`).
- **Test sheet and mandatory visual inspection:** Each option includes an HTML page displaying its logo in:
  - **Size:** One standard size (around 256 px). The favicon and other small sizes come later, once the logo is chosen.
  - **Presentation:** On its primary background (whichever highlights it best per `Design.md`) and as a social avatar.
  - **With the name (if applicable):** Using the fonts and colors from `Design.md`.
  - **Inspect before delivery:** Each agent must open its test sheet, take screenshots, and **visually inspect them** to fix crooked strokes, misalignment, or awkward optical weight. Never deliver an SVG written blind.

## 4. Finishing up

1. **Interactive fine-tuning (optional):** Once the Director picks the winning option, ask if they want to fine-tune details visually before closing. If they accept, generate a single self-contained interactive HTML file (no dependencies) for that option with live controls (stroke width, corner rounding, symbol-to-text ratio, spacing, and colors on light and dark backgrounds) and a "Copy values" button to apply the final adjustments to the SVG.
2. **Final file:** Produce the clean final SVG of the chosen option (`logo.svg`, and `logo-icon.svg` if it has a standalone symbol). If the SVG contains text using an external font, convert it to paths (`<path>`) or let the Director know which font it depends on so the typeface does not change when opened in another program.
3. **Entering the bases:** With the chosen option, propose the "Logo" section in `Design.md` (its concept) via `include-idea`. Minimum legible size is recorded later, when the favicon and other small sizes are produced.
4. **Save and archive:** Save the chosen sheet with its final SVG and archive the rest as described in "When finished" in `../../Common/Design Rounds.md`.

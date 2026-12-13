---
name: explore-web-design
description: Explores how a project's website looks, starting with the home page, from refining its brand to reinventing it. At the start, the Director chooses how far to go from the brand, what to keep unchanged, and how much design risk to take. Across rounds, several agents each propose a distinct page, and the Director picks one, asks for variants, or discards them all until settling on one. The chosen option enters the bases via include-idea, and implementing it is saved as an approved idea to turn into steps with create-step. Invoked only by the Director.
argument-hint: "[what you are looking for in the design, optional]"
disable-model-invocation: true
---

> **Agentic Work Core:** If you have not loaded the core in this session yet (or you are resuming after compaction), read `../agentic-work/SKILL.md` relative to this `SKILL.md` folder first. Resolve relative paths to package resources (`../../Common/...`, `../../Programs/...`, `../../Templates/...`, `../...`, `./...`) relative to the package file that contains them (project paths like `Bases/`, `Files/`, and `Temp/` always start from the project root), and invoke every `Programs/*.mjs` by its absolute path in quotes from the project root.

# Explore Web Design

Request: $ARGUMENTS

You explore how a project's website looks, starting with the home page. How far it departs from the brand is decided by the Director at the start, using the range:

- **Refine:** The same brand, keeping its colors, fonts, shapes, and voice. Only the page layout and composition change.
- **Explore:** The brand remains recognizable, but anything the Director does not lock down can move freely, such as palette, fonts, shapes, or imagery.
- **Reinvent:** Untied from the current site and from `Design.md`. Only the project's purpose from `Rationale.md` stays fixed. Even tone and character can change.

How much risk the design takes is also decided by the Director at the start. It is separate from the range and serves as guidance for the agents, not a rigid rule:

- **Classic:** Proven and familiar, with recognizable structure and immediate readability. Wins on clarity and order without distracting experiments: the design supports the content without stealing focus.
- **Expressive:** Easy to navigate, with distinctive visual choices and graphic craft that feel custom-built, far from the typical industry template.
- **Bold:** Breaks the industry mold and takes real risk in composition, pacing, interaction, or concept to stay memorable from the first second, aiming for impact even if it is not for everyone. Above all, it explores ways of interacting that differ from a traditional website: how the page responds and unfolds. It still operates like any web page: scrolling down advances in sequence, and clicking navigates elsewhere. What differs is what happens in between: the page does not have to scroll up like a flat sheet, and can move sideways, zoom in, transform, or shift scenes.

The risk is in the design, not in how new the technology is.

If the project does not have a brand yet, run `explore-brand` first.

## 1. Before starting

1. Check the Director's preferences as described in `../../Common/Check Preferences.md`. Here, the Leader's model and reasoning (your session) and the Implementer's model and reasoning (used by the option agents) apply.
2. Read `../../Common/Design Rounds.md`, which governs the entire exploration. Suggest the free MCPs to the Director if the conditions there are met, and do it now, because a new MCP only appears in a new session.
3. Ask the Director for the range: refine, explore, or reinvent. If the request already states it, confirm it. If they choose explore, also ask what they want to keep unchanged, using a checklist: colors, fonts, shapes and icons, imagery, and copy voice. Anything unchecked is free to change. Layout is not on the list because all three ranges explore layout. If your program has a multi-select question tool, use it.
4. Ask how bold they want the design to be. Offer **Classic**, **Expressive**, **Bold**, and **Mix risk levels**, in that order. If they have no preference, default to Expressive.
5. Ask how many designs they want to explore in the first round. Offer **3** (a quick exploration), **5** (a balanced range, the default), **10** (a wider range with higher AI usage), or **Other** so they can specify a number. If they selected **Mix risk levels**, wait until they choose a number, then ask how to split the designs across two or all three levels.
6. Read `Rationale.md` from the bases (why the project exists) and `Design.md` (the brand, general and web guidelines, and target audience). When refining or exploring (which build on the brand), if the brand lives in files outside the bases, ask the Director to bring it in first with `include-idea`, and if `Design.md` has unfilled parts outside "Visual direction" (which this skill proposes), follow `../../Common/Fill Templates.md`. When reinventing, this is not needed because the options do not follow it.
7. Check whether the site already exists and is live, using the bases and project code; if unclear, ask the Director. If it exists, ask how to use it in one question for the entire exploration: have some options build on it, use it only as a baseline for comparison, or do not use it at all. When reinventing, offer only the last two options. If used, take desktop JPEG screenshots of its home page. Start it with `npm run start` at the root or in the web subproject, or however the project opens it. If that is not possible, ask the Director for the live URL or screenshots; if neither is available, proceed without that comparison if they agree. Those screenshots serve as the baseline and appear alongside the options on the comparison page.
8. Write the brief in five to ten lines: what the home page must achieve, for whom, what is not working today, whether the site already exists, the range, what is kept unchanged, and the design risk level. Show it to the Director and wait for approval.

## 2. The rounds

Follow `../../Common/Design Rounds.md`. Each option is the home page, and its `Direction.md` states its range, risk level, and what changed from the brand. Open it with one plain-language sentence (no design jargon) stating what the user sees or does first upon arriving, such as "sees the result immediately" or "can try the service without signing up", so options differ in user experience and not just visual styling. That sentence serves as the option's idea on the comparison page.

The foundation of the options is what each one keeps from `Design.md`, not the current site. If the Director wanted some options to build on the current site, split the directions: some start from it and their agent sees it, while others start only from `Design.md` and their agent sees neither the site, its screenshots, nor its code, so it does not anchor on it. Otherwise, no agent sees it. Unless the Director chose not to use it, it still appears on the comparison page for them. What varies across options depends on the range:

- **Refine:** Composition: which elements appear on the page and where, section structure, what appears first, heading sizes and hierarchy, spacing, rhythm between blocks, density, navigation, and footer. Look to references for those ideas; do not re-explore audience, tone, or character, which are already set in the bases.
- **Explore:** Composition plus whatever the Director did not lock down. Each option takes its own line, and references may come from other industries as long as the brand remains recognizable. For that reason, every agent also receives what `Design.md` says under "Recognizable at a glance by", even if its option keeps nothing else.
- **Reinvent:** Everything except why the project exists. Each option is a distinct line from the others and from the current site (which, if used, serves only as a comparison baseline), and references can come from anywhere. `Design.md` provides awareness of what exists today, but options do not have to follow it.

The risk level chosen by the Director tells each agent how far it can push. Each agent decides how to interpret it within its direction. If an option uses a technique not supported by all browsers, its `Direction.md` states where it works and what degrades where it does not. A bold option that starts from the current site looks at it to know what content exists without inheriting its structure or sections, and draws its reference from another medium (such as a video game, magazine, presentation, or film) so the page feels like something else without changing how it is navigated.

When the Director picks an option, they can request variants of it for the next round, each time with its own range, locked elements, and risk level (for example, reinvent in round one and refine in later rounds). Each variant starts from the chosen option: its agent receives that option's page and direction, the round's range, and what is kept from that option instead of `Design.md`, so it does not snap back to the old brand. If the Director mixes options, the agent also receives the parts rescued from the other options.

## 3. Finishing up

1. With the chosen option, propose "Visual direction" under "The web" in `Design.md` via `include-idea`: the chosen layout and the rules that follow from it, such as heading hierarchy and components.
2. Compare the option against the current bases to capture everything that changed across the rounds. If anything in the brand changed (such as colors, typography, shapes, or voice, which happens when exploring or reinventing), propose those updates via `include-idea`, each in its section of `Design.md`. Remind the Director that a brand change affects every medium in the project (such as an app), and that anything derived from `Design.md` (such as a brand manual) must also be updated.
3. Do not update the tables in `Design.md` that the Verifier checks yet (such as colors, typography, spacing, or content width). Include them in the approved idea in the next item so those values enter the tables in the same step that changes the code, as explained in "Values checked by the Verifier" in `../../Common/Bases Management.md`.
4. Also propose applying the design to the site as an approved idea, since it is a large effort turned into steps with `/create-step` when its turn comes: first the global CSS and shell, then the home page, then the remaining pages, each with its mobile layout derived from desktop. Any step that changes a verified value also updates the code of every medium whose Verifier checks that row and column, across all three ranges. If the brand changed, redesigning the other media goes as a separate approved idea.
5. Save the chosen option and archive the rest as described in "When finished" in `../../Common/Design Rounds.md`.

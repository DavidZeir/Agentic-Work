# Design Rounds

This is how `explore-brand`, `explore-logo`, and `explore-web-design` work: in rounds, each with several options built by separate agents, until the Director chooses. Each skill specifies what varies between them: where it starts, what to look for in references, what each option is, and where the chosen result goes.

Each exploration works in its own folder under `Temp/` so two explorations running at once do not collide: `Temp/design-brand/` for `explore-brand`, `Temp/design-logo/` for `explore-logo`, and `Temp/design-web/` for `explore-web-design`. Below, this folder is referred to as `Temp/design-X/`. Inside it, each agent saves everything in its own folder, including helper files used to inspect its work (such as section screenshots), and deletes those helpers when done. No agent uses a temporary folder shared with other agents, such as the session folder, because files collide there and one agent ends up seeing another agent's option.

## References

Before the first round, find a distinct reference for each option from the sources below. Each skill says what to look for, and you do not need to browse them all: pick the ones that fit the project. Save a screenshot of each reference and note where it came from and what is being taken from it. They are inspiration: no option copies an entire reference.

### How to browse them

- **Browser:** Use your program's built-in browser, or Playwright if you do not have one, because several sources block simple fetchers.
- **Logins:** If a source asks to sign in, do not enter passwords. Ask the Director to sign in using the built-in browser, where the session stays saved. If they prefer not to, move on to other sources.
- **Human verification:** If a source asks to verify you are human, do not try to solve it and move on to other sources, because those checks often fail in built-in browsers even with the Director's click.
- **Free MCPs:** SiteInspire and One Page Love have free MCPs, which are the cleanest way to browse them. One Page Love does not require an account, and SiteInspire requires registering and signing in.
  - **When to suggest them:** Only when your skill asks for it, and if your session does not have them and `SuggestDesignMcp` is enabled in preferences. Tell the Director what they are for, that they are free, that SiteInspire requires an account, that One Page Love logs searches and IP addresses, that they can be removed with one command, and that if they say no, they will not be asked again on this computer.
  - **If they accept:** Run the commands for your program. The Director signs in to SiteInspire from a regular terminal or PowerShell: in Codex, run `codex mcp login siteinspire`; in Antigravity, open `agy`, type `/mcp`, and complete `siteinspire` authentication (or do it from the app's MCP settings); in Claude, open `claude`, type `/mcp`, choose `siteinspire`, and select **Authenticate**. Because a new MCP only appears in a new session, the Director decides whether to open a new session now or continue here with the browser.
  - **If they say no:** Set `SuggestDesignMcp` to `false` in `~/.agentic-work/Preferences.json` and continue with the browser.
  - **Using SiteInspire:** Browse by categories (`all_categories` and `explore_websites`), because free-text search mixes up names.

  ```
  codex mcp add siteinspire --url https://www.siteinspire.com/api/mcp
  codex mcp add onepagelove --url https://api.onepagelove.com/mcp
  agy mcp add siteinspire https://www.siteinspire.com/api/mcp
  agy mcp add onepagelove https://api.onepagelove.com/mcp
  claude mcp add --transport http --scope user siteinspire https://www.siteinspire.com/api/mcp
  claude mcp add --transport http --scope user onepagelove https://api.onepagelove.com/mcp
  ```

- **Paid MCPs:** The largest libraries of real product screens, [Refero](https://refero.design/) (with styles extracted from real products), [Mobbin](https://mobbin.com/), and [Nicelydone](https://nicelydone.club/), only grant agent access via paid MCPs. [Savee](https://savee.com/) and [Landingfolio](https://www.landingfolio.com/) also offer them. Use them if the Director already has them connected. Subscribing is up to the Director.
- **Audience:** No source filters by audience, so translate the audience into an industry and style, and note which ones you used to pick each reference.
- **Paid placements:** Awards charge entry fees and several galleries sell spots, so what appears most often is not necessarily what works best.
- **Few pages:** Browse only a few pages per project, at a human pace: for one reference per option, you do not need more.
- **Screenshots:** Take them from the actual site linked by the gallery, not from the gallery's thumbnail image (several prohibit copying those). Save them in `Temp/design-X/references/`. If the reference is not a website (such as a print identity or a Color Hunt palette), its link and what is taken from it are enough.
- **A dead or changed source:** Let the Director know so this list can be updated.

### Brand and style, for `explore-brand` and `explore-web-design`

- **[BP&O](https://bpando.org/):** Critiques of full brand identities, covering strategy, craft, and visual language.
- **[Brand New](https://www.underconsideration.com/brandnew/):** Identity redesigns, by industry, color, typography, and form. Without an account it only shows before-and-after; full reviews require the Director's subscription.
- **[Branding Style Guides](https://brandingstyleguides.com/):** Real brand manuals, by sector, region, language, and year.
- **[Mindsparkle](https://mindsparklemag.com/):** Applied identities, by topics such as coffee, hotel, or real estate.
- **[SiteInspire](https://www.siteinspire.com/) and [One Page Love](https://onepagelove.com/):** How websites in an industry look, by subject, genre, color, and font, to see the visual language that audience speaks.
- **[The Component Gallery](https://component.gallery/):** For voice and tone, because it flags which design systems document theirs.
- **[Identity Designed](https://identitydesigned.com/) and [Typewolf](https://www.typewolf.com/):** Archives of identity case studies and font pairings (stopped updating in 2024 and 2025).
- **[UI/UX Pro Max font pairings](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/main/src/ui-ux-pro-max/data/typography.csv):** Google Fonts pairings for headings and body text, grouped by character.
- **[Color Hunt](https://colorhunt.co/):** Color moods without brand context. Check contrast.
- **[Cosmos](https://www.cosmos.so/explore):** Standalone imagery without a brief or clear author, for mood and character when the project does not fit a standard industry (such as rebellious or political themes).
- **[3dicons](https://3dicons.co):** CC0-licensed 3D icons that can be used directly.

### Layout and composition, for `explore-web-design`

- **Full websites:**
  - **[SiteInspire](https://www.siteinspire.com/):** By style, type, subject, and platform, especially editorial, cultural, and studio sites.
  - **[One Page Love](https://onepagelove.com/):** Single-page sites and standalone sections (such as pricing, testimonials, or FAQs) by genre, color, platform, and font.
  - **[Awwwards](https://www.awwwards.com/websites/):** Expressive brands, by category, technology, country, and font, with an agency slant.
- **Depending on the project:**
  - **[CSS Design Awards](https://www.cssdesignawards.com/website-gallery):** By industry and color.
  - **[Recent](https://recent.design/websites):** Bold or motion-heavy brands.
  - **[Lapa Ninja](https://www.lapa.ninja/) and [SaaS Landing Page](https://saaslandingpage.com/):** SaaS or AI products.
  - **[The FWA](https://thefwa.com/):** Experimental or interactive projects. Search-only.
  - **[Dark Mode Design](https://www.darkmodedesign.com/):** If the project already chose a dark theme.
- **Components and patterns:**
  - **[The Component Gallery](https://component.gallery/):** How dozens of design systems solve the same component.
  - **[GOV.UK Design System](https://design-system.service.gov.uk/):** Public services, workflows, and accessible forms.
  - **[Carbon](https://carbondesignsystem.com/):** Enterprise and data-heavy products. Readable without an account. Its [free MCP](https://www.carbondesignsystem.com/getting-started/carbon-mcp/onboarding-and-setup), which requires an IBM account, is mainly useful when building with Carbon.
  - **[UI-Patterns](https://ui-patterns.com/):** The reasoning behind a structure, with the problem and solution for each pattern. Welcomes agents and publishes its full text at [`llms-full.txt`](https://ui-patterns.com/llms-full.txt).
  - **[Material](https://m3.material.io/), [Polaris](https://shopify.dev/docs/api/polaris), and [Atlassian](https://atlassian.design/):** Only to read how they solve a pattern, without reusing Polaris or Atlassian code or styling.
- **For refining in later rounds:**
  - **[Navbar Gallery](https://www.navbar.gallery):** Navigation bars.
  - **[Supahero](https://supahero.io):** Hero sections, mostly from real brands. No filters.
  - **[CTA Gallery](https://www.cta.gallery):** Buttons and calls to action.
  - **[Footer Design](https://www.footer.design):** Footers.

## A round

1. Give each option a distinct direction with its reference, and write it in a few lines in `Temp/design-X/round-N/option-N/Direction.md`. The first round has 5 options unless the Director asks for a different number.
2. Launch one agent per option, all at the same time: an agent of your own program, using the `Implementer` model and reasoning from preferences, as described in `Check Preferences.md`. If your program does not allow launching that many at once, launch them in batches, still one agent per option. Each agent also receives the resolved absolute path of `../skills/agentic-work/SKILL.md` to load the core rules. Each one receives the brief, its direction, its reference, what it keeps from `Design.md` (or the option it branches from, if it is a variant), what its skill requires for each option, and this section. It does not see the other options, so they do not converge.
3. Each agent builds its option in static HTML inside its own folder, without touching project code:
   - **Copy:** Whatever text the agent considers best for its option.
   - **Variables:** Colors, fonts, and spacing go as CSS variables at the top so they can later move straight into the project's global CSS.
   - **New fonts:** Free for commercial use and licensed for the web, such as Google Fonts or Fontshare, because the chosen font will ship on the site. Paid fonts only if the Director asks for them.
   - **Desktop first:** Build for desktop with readable contrast. Mobile layout is worked out later when moving into the site, based on the desktop identity.
   - **Screenshots:** At desktop size, in the option's folder, as JPEG to keep archive sizes small. Take them with the browser in a dedicated tab, because agents share the browser and can otherwise disturb each other's tabs.
4. Build the comparison page, `Temp/design-X/round-N/index.html`: options side by side, each with its screenshots, a link to its reference, a one-line summary of its idea, and a link to its page. If there is an existing design and the Director wants to compare against it, place it first as the baseline. Give the Director the link to that page.
5. Wait for the Director, because choosing is their role. They pick one, combine elements from several, or ask for another round with feedback. If none convince them, the next round tests new directions. Discarding options is part of the process: unchosen options are not rescued or defended.
6. The next round builds on the Director's feedback with whichever options they want: it can continue the same branches, narrow down to one, or open new ones. If only one part remains undecided (such as the header), the round shows only that part, with the chosen version and two or three variants at the same scale, without full pages or new references. Afterward, the preferred variant is integrated into the full page with updated screenshots. Rounds end when the Director states which one wins.

## When finished

If the Director chose a mix of options, first combine it into a single page with its screenshots. The chosen result enters the bases via `include-idea`, as each skill specifies. Copy the chosen page, along with its screenshots and the assets it uses (such as images), into the bases in its own folder with relative paths as a reference specimen for `Design.md`: `Bases/Design/Web/Chosen YYYY-MM-DD/` for `explore-web-design`, `Bases/Design/Brand/Chosen YYYY-MM-DD/` for `explore-brand`, and `Bases/Design/Logo/Chosen YYYY-MM-DD/` for `explore-logo`, using today's date. Open it from there to verify that it loads completely. Then move all of `Temp/design-X/` (including all rounds, unchosen options, comparison pages, and reference screenshots) to `History/YYYY-MM-DD Exploration - Exploration name/` with today's date, so it can be revisited if needed. Do not delete anything: if something is unwanted, the Director deletes it. Screenshots, including reference screenshots (which belong to their owners), are not tracked in git as specified in `.gitignore`, and remain only on this computer.

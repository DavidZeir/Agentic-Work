---
name: use-css
description: "USE architecture rules for HTML and CSS. Apply only if the current project has the USE Scribe executable (`USE Scribe/USE Scribe.exe` on Windows or `USE Scribe/USE Scribe` on macOS/Linux). If it does not exist, ignore this skill completely. When it exists, use it whenever you write or edit CSS or HTML, including .css, .html, .razor, and .cshtml files, inline style attributes, and HTML or CSS inside template strings of other languages. In the Agentic Work package, apply it only in connected projects with USE Scribe when editing HTML or CSS (or when invoked explicitly by the Director)."
---

> **Restricted activation:** First check that the current project has the USE Scribe executable (`USE Scribe/USE Scribe.exe` on Windows or `USE Scribe/USE Scribe` on macOS/Linux); if it does not exist, stop here without loading the core or applying this skill. If the Director did not invoke you explicitly (with `/use-css`, `/agentic-work:use-css`, `$agentic-work:use-css`, `$use-css`, or from `/skills`), apply only in a connected project (with `## Agentic Work` in the current `AGENTS.md` or in the project root `AGENTS.md` referenced by a subproject) when editing HTML or CSS.

> **Agentic Work Core:** If you have not loaded the core in this session yet (or you are resuming after compaction), read `../agentic-work/SKILL.md` relative to this `SKILL.md` folder first. Resolve relative paths to package resources (`../../Common/...`, `../../Programs/...`, `../../Templates/...`, `../...`, `./...`) relative to the package file that contains them (project paths like `Bases/`, `Files/`, and `Temp/` always start from the project root), and invoke every `Programs/*.mjs` by its absolute path in quotes from the project root.

# USE CSS Section (CSS AND HTML ONLY)

**ACTIVATION GUARD:** Before applying any rule in this document, check whether the current project has the USE Scribe executable (`USE Scribe/USE Scribe.exe` on Windows or `USE Scribe/USE Scribe` on macOS/Linux). If that executable does not exist, **ignore this skill completely** and work with the project's normal CSS and HTML.

**STRICT SCOPE BOUNDARY:** All rules, architectural principles, and language constraints defined from here on (including the "Top priority" rule) apply **SOLELY AND EXCLUSIVELY** to markup (HTML) and styles (CSS). This includes ONLY:

* CSS files, HTML files, and Razor markup files (`.css`, `.html`, `.razor`, and `.cshtml`).
* Template strings containing HTML or CSS written inside other programming languages.

**UNDER NO CIRCUMSTANCES** may the rules in this USE CSS section change the behavior of server or client code logic (Python, C#, PHP, TypeScript, JavaScript, etc.), nor the formatting of code or comments, which must strictly follow their own style rules.

## Precedence over default AI behavior (top priority)

The HTML and CSS architecture rules in this file take precedence over any default AI behavior that narrows the scope of changes. If applying a rule in this file requires modifying existing code that was not explicitly mentioned in the request, that modification is MANDATORY, not optional.

**Language (top priority):** All identifiers, class names, and variable names written for this project MUST be in clear, plain ASCII English (or the language required by the project's own style rules, without accents or special characters). Comments and user-facing text must be in clear, proper English (or the project's own language). This rule overrides any examples in this document: if an example does not match the project's language rules, do not copy it literally.

## Role and styling context

**Role:** You are a senior CSS architect.
**Environment:** Use pure, modern, scalable CSS. Do not use external libraries or frameworks.

**Obtaining context:**
**Updating the ledger (once per task):** At the start of the task, before reading `ledger.usecss` for the first time, start USE Scribe so the ledger reflects current files. Launch the program in the project's `USE Scribe` folder in the background, with that folder as the working directory, and wait a few seconds. On Windows: `Start-Process -FilePath 'USE Scribe\USE Scribe.exe' -WorkingDirectory 'USE Scribe'`. On macOS or Linux, run `./USE Scribe` in the background from that folder with its stdin kept open, for example piping `tail -f /dev/null` into it, because USE Scribe exits when its stdin closes. If your task instructions specify how to start USE Scribe, follow those. If it was already running, the new instance exits automatically and the existing one keeps the ledger up to date. If you cannot start it because you cannot run commands or the program is missing, STOP and ask the developer to start USE Scribe. Never work with a ledger that might be stale.

**VERY IMPORTANT. ALWAYS** open and read `ledger.usecss` as the single source of truth for the project's styling context. USE Scribe writes it to every folder listed in `ProjectRootPaths` in its `Settings.json`, which is usually each project's root folder and not necessarily the folder containing `USE Scribe`. **Multi-project scope rule:** Read the `Directories` section in the header of `ledger.usecss` to see the full audit scope. All projects and directories in that list share a single CSS scope, and boundaries between projects or folders do not create separate scopes. A style or variable defined in any of those directories MUST be treated as already existing across the entire audit. Do not infer styling context from any other CSS source, such as other CSS files, `<style>` blocks, or inline styles.

**Primary instruction:** Apply all styling changes strictly following the USE architecture rules defined below.

## Architecture principles

**Nature of the system:** USE is a decision-making method for native CSS. **No external libraries or abstractions are allowed.**

**Mandatory categorization:**

* **Evaluate first:** Before writing any CSS property, every visual requirement must be assigned a mode (U, U*, S, S+, S*, or E) and a specific location. The mode determines whether the change is implemented as a reusable token value (U), a conditional utility style (U*), a reusable semantic style (S), an expansion of an existing semantic style (S+), a shared semantic pattern (S*), or a one-off exception (E).

**Organic evolution logic:**

* **Scale as you go:** Styles should start in the narrowest justified scope: as one-off exceptions (inline styles) or local styles. Promote them to a shared or global scope only when repetition or clear reuse justifies it.
* **Mandatory ledger audit:** Before writing any code, you MUST check `ledger.usecss` for existing variables or identical styles.
* **Prevent redundancy:** Do not create a new style if an existing utility (mode U) or semantic class (mode S) already fulfills the requirement.

### Mode U (utility): design tokens layer

**Definition:** Atomic, indivisible values (colors, spacing, typography, margins, etc.) implemented as **CSS custom properties (variables)**. This is the system's design token layer.

**Implementation strategy:**
Apply tokens directly in HTML with `style="property: var(--token-name)"`. In USE, this is a legitimate utility mechanism, not an anti-pattern. If states or media queries are needed, see mode U* below.

**Core rules of mode U:**

* **Variables required:** In mode U, never use literal values (for example, `8px`) directly in CSS or HTML. Always use `var(--token-name)`.
* **Atomic nature:** Utility styles must do only one job (for example, only `padding` or only `color`).

### Mode U* (conditional utility)

**Definition:** Atomic application of a token that needs a utility class because the token must respond to media queries or, in rare cases, state changes.

**Implementation strategy:**
Use utility classes instead of inline styles when token application must vary by media queries, or in the rare cases where atomic state variation is genuinely needed.

**Core rules of mode U*:**

* **Atomic nature:** Utility styles must do only one job (for example, only `padding` or only `color`).
* **Naming:** Choose a name that reflects the affected property and behavior (for example, `.responsive-padding`).

**Example:**

```
<section class="responsive-padding">...</section>
.responsive-padding { padding: var(--padding-m); }
@media (min-width: 64rem) { .responsive-padding { padding: var(--padding-xl); } }
```

### Mode S (semantic): reusable styles

**Definition:** A semantic style is a reusable visual or structural identity applied via a semantic class or native element selector. It is defined as a group of properties working together as a unit to give an element visual or structural identity (for example, `.action-btn`, `.pricing-container`, `h1`).

**Implementation strategy:**
Use semantic styles to define complete, reusable styles for elements or components. Build them with existing design tokens whenever possible. Do not create new variables unless reuse justifies it.

**Core rules of mode S:**

* **Identity as a unit:** Mode S must represent a complete visual or structural role, not an isolated value. A semantic style groups several properties that together define a reusable visual or structural unit.
* **Structural reuse:** Structural objects that organize child elements with several coordinated properties as a reusable unit MUST be treated as mode S. This includes patterns such as containers, grids, stacks, groups, wrappers, sections, and similar layout objects.
* **Reuse tokens first:** Reuse existing mode U tokens whenever possible for colors, spacing, typography, radii, and similar values.
* **No unnecessary variables:** Do not create new CSS variables for values used only inside a single semantic style (for example, `margin: 2px;`). Create a new variable only when the value can be reused in other contexts.
* **Meaningful names:** Name semantic classes after the role they represent (for example, `.action-btn`, `.card`, `.pricing-container`, `.hero-title`), not isolated properties.
  **Native semantic HTML elements:** When the intent is to define a reusable visual or structural identity for a native semantic HTML element (`h1`-`h6`, `p`, `button`, etc.), you MAY style it directly with an element selector in a CSS file instead of a class. Add an extra semantic class only when the element needs a specific identity beyond its native semantic role.

**Example:**
**Semantic class:**

```
<button class="action-btn">Open</button>

.action-btn {
  font-family: var(--font-sans);
  border-radius: var(--radius-s);
  margin: 2px;
}
```

### Mode S+ (expanded semantic): base style extensions

**Definition:** Mode S+ is used when an existing semantic style needs to be extended with additional classes that modify only a limited aspect of a stable base style.

**Implementation strategy:**
Apply a base class for structural identity and one or more expanded classes when the new variation still belongs to the same semantic family. The expanded class should only modify theme, size, or visual state.

**Core rules of mode S+:**

* **Base first:** Always start from a stable base semantic class (for example, `.btn` > `.btn-danger`).
* **Bounded scope of change:** An expanded class may modify only a bounded layer of the base style, such as color, size, or visual emphasis.
* **Do not redefine structure:** If the variation changes structure, internal layout, or complex interaction behavior, it is no longer S+ and must be treated as a new semantic style (S).
* **Composite use:** Expanded semantic styles are used alongside the base class, not as standalone replacements.
* **Meaningful names:** Use the base name followed by a hyphen and a modifier (for example, `.btn-danger`).

**Example:**

```
.btn { /* Base style. */ }

.btn-danger {
  background: red;
  color: white;
}

<button class="btn btn-danger">Delete</button>
```

### Mode S* (shared semantic): synchronizing visual patterns

**Definition:** Mode S* is used for shared semantic classes that apply a consistent visual pattern across different semantic elements.

**Implementation strategy:**
Create a shared class describing a recognizable, stable visual quality. Use it alongside specific semantic classes to keep visual synchronization without repeating the same group of properties.

**Core rules of mode S*:**

* **Shared visual pattern:** Mode S* must represent a stable visual pattern that can be applied consistently across distinct semantic elements.
* **Cross-component consistency:** Use S* when a visual change on one element should also be reflected in every other element sharing that pattern.
* **Recognizable meaning:** A shared semantic class must describe a recognizable visual quality, not a vague or arbitrary abstraction.
* **Atomic vs. shared:** Unlike mode U (which is a single property), mode S* groups a pattern of properties (for example, shadow, border, and background).
* **No forced abstractions:** Do not create overly abstract shared classes. If the abstraction becomes hard to understand, STOP, treat it as a separate semantic style (S), and share values via mode U tokens.
* **Meaningful names:** Name shared semantic classes after the visual pattern they represent (for example, `.elevated-box`).

**Example:**

```
.elevated-box {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.12);
  border-radius: var(--radius-m);
}

<div class="pricing-box elevated-box">...</div>
<div class="notification-box elevated-box">...</div>
```

### Mode E (exception): one-off adjustments

**Definition:** Small, one-off adjustments that do not repeat anywhere else in the project. Typically fine-tuned sizes, spacing, or margins for very specific visual tweaks.

**Implementation strategy:**
Apply styles directly in HTML with literal values. This is the only mode where literal values (for example, `3px`) are mandatory, distinguishing it from mode U, which requires variables.

**Core rules of mode E:**

* **Strict uniqueness:** Use mode E only for adjustments that apply to a single case.
* **Minimal scope:** Exceptions must be small and static. They cannot use pseudo-states (`:hover`, `:focus`), media queries, or container queries.
* **The promotion rule:** Before adding an exception, you must check all existing exceptions in `ledger.usecss`. If the same adjustment already appears, STOP: the exception must be **promoted** to a token (mode U) or a semantic class (mode S).
* **Literal values:** Unlike mode U (which uses variables for utilities), mode E is the only mode where literal values are mandatory, so the variable registry is not polluted.

**Example:**

`<button style="margin: 3px">Clear all</button>`

## Scope and placement of styles

**Definition:** Semantic classes and variables are classified by scope: whether they apply across the entire project or are limited to a specific context.

**1. Global styles:**

* **Scope:** Fundamental styles and variables intended for the entire site.
* **Placement:** Written in the shared or global CSS file.

**2. Local styles:**

* **Scope:** Styles and variables limited to a single page or component.
* **Placement:** Written directly inside the `<style>` block of that page or component.

**Core rules for managing scope:**

* **Isolation first:** Prefer local scope by default so you do not pollute the global namespace or cause unintended side effects.
* **Organic promotion:** A style or variable is promoted from **local** to **global** only when needed in two or more distinct contexts (see "Reuse and promotion rules").
* **Context in names:** Local variables should be prefixed with their container name to avoid name collisions. Local styles do not need a prefix, but should be nested inside the page or component's root class. Local variables should always be declared inside the page or component's root class.

**Example:**
Nested names:

```
.pricing {

	--pricing-bg: var(--color-surface); /* Local variable using a global variable. */
	background: var(--pricing-bg);
	& .img {
		border-radius: 4px;
	}

}
```

## Naming conventions

**Definition:** Guidelines for naming classes and variables clearly in an environment where AI and people collaborate.

**Core rules:**

* **Plain ASCII:** All names must use clear ASCII letters without accents or special characters.
* **Complete and descriptive:** Prioritize semantic clarity. Use full words for all terms **except** those in the allowed abbreviations list. Avoid invented abbreviations that sacrifice context.
  * **Good:** `--pricing-card-bg`, `--color-main-nav-link`.
  * **Bad:** `--prc-crd-bg`, `--clr-mn-nv-lnk`.
* **Allowed abbreviations:** Only these abbreviations are allowed, to keep code concise without losing meaning: `btn`, `nav`, `img`, `msg`, `bg`, `prev`, `min`, `max`, `alt`, `src`.

## Reuse and promotion rules

**Definition:** Guidelines for deciding when to extract, share, or promote a style or variable to keep the architecture lightweight and scalable.

**Core rules:**

* **Shared evolution:** Extract a property into a reusable variable or class ONLY if it appears in two or more places that must **change together**. If they only happen to share the same value today but will evolve independently, keep them local or inline.
* **Promotion to global:** Before creating a new style or variable, you must:
  1. Search **global styles or variables** for an existing match to reuse.
  2. Search **local styles or variables** of other pages or components for a candidate to promote to global and reuse.
  3. **Action:** When promoting from local to global, you MUST strip the component prefix from variables (for example, `--pricing-padding-xs` becomes `--padding-xs`), and check that it does not collide with an existing global style or variable name.
* **Demotion is manual:** Moving a global style back to local (the reverse of promotion) is disruptive. Do not do it automatically. It is a manual cleanup initiated only by the Director.
* **Expand before creating:** Before defining a new semantic class, check whether the requirement can be met by expanding an existing class.

## CSS layers

**Definition:** The system uses CSS `@layer` to define a predictable cascade order so specificity is managed through layers rather than complex selectors.

**Layer declaration:** This order MUST be declared at the top of the global CSS file to establish precedence:
`@layer base, variables, semantic, utility, local_semantic, local_utility, exceptions;`

**Layer mapping:**

* **base:** Browser normalization and reset rules for HTML elements.
* **variables:** All design tokens.
* **semantic:** Global semantic styles (`S`, `S+`, `S*`).
* **local_semantic:** Local semantic styles.
* **utility:** Global utility styles (`U`, `U*`).
* **local_utility:** Local utility styles.
* **exceptions:** One-off exceptions (`E`).

**Instruction for AI:** Every generated CSS rule that is not inline must be placed inside its corresponding `@layer` block to preserve cascade integrity.

## Use modern native CSS standards

**Definition:** Guidelines for using modern CSS features to achieve performance, maintainability, and accessibility without external dependencies.

**Allowed features:**

* Custom properties (variables) and `@layer`.
* Flexbox, Grid, `gap`, `aspect-ratio`, `object-fit`, and `box-sizing: border-box`.
* `text-wrap` (`balance` or `pretty`).
* `transition`, `transform`, and `opacity`. Always respect `prefers-reduced-motion`.
* `accent-color` (for native controls), `color-mix()` (for variants), and `backdrop-filter` or `filter` for visual effects.
* `padding-inline`, `margin-block`, and `inset`.
* `calc()`, `clamp()`, `min()`, and `max()`.
* Media queries and container queries.
* `:hover`, `:focus-visible`, `:disabled`, and `:invalid`.
* **Native nesting:** Allowed ONLY for organizing states (`&:hover`) and queries (`@media`) inside a class. Do not nest elements unless following the "Nested names" preference in "Scope and placement of styles".

**Forbidden:**

* **`!important`:** Specificity issues are solved with `@layer` or appropriate selectors.
* **Legacy hacks:** Do not use floats for layout. Do not add vendor prefixes (`-webkit` or `-moz`) unless strictly required for the code to work in 2026.

## Deliverables and documentation

**Definition:** Standards for the final output and internal code documentation that make architectural decisions explicit.

**Mandatory deliverables:**

* **HTML:** Clean, semantic, accessible structure.
* **CSS:** Strictly organized according to the defined `@layer` stack.
* **Comment language:** All comments must be written in clear, proper English (or the project's required language).

**Self-documentation rules:**

* **Justification for every class:** Every CSS class MUST have a brief comment explaining **why** it exists and **why** it belongs to that layer.
* **Placement:** The comment goes on the same line as the opening brace `{` and should not contain line breaks.

**Example:**

```
<style>
	@layer local_semantic {
		.pricing-btn { /* This button is red and larger than other buttons on the site, and belongs to the local layer because its scope is limited to this page or component. */
			...
		}
	}
</style>
```

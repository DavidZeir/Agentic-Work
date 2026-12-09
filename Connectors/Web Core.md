# Web Core

What you need to know for web projects built from Web Core, the TypeScript and Cloudflare template.

## How a project starts

- **With the Core generator:** The project is created with `Programs/crear-proyecto.mts` from public Web Core, the clone of `github.com/DavidZeir/Web-Core`, which holds what was copied from Web Core using `Programs/Share/Copy.mjs`. In the private copy of Web Core, the one that holds its bases, the generator halts without creating anything. If there is no clone of public Web Core on the computer, clone it first into any folder. The comment at the top of that file explains how to run it and what values it asks for. Ask the Director for any values you do not know.
- **Before cloning:** The generator only writes into an empty folder, so run it before cloning the repository. Since you can no longer clone into it afterward, connect it to the empty GitHub repository with `git init` and `git remote add origin [repository URL]`.
- **What comes next:** At the end, the generator lists what still needs to be done by hand. Complete the rest of the setup following Case 2 ("Existing project without the full workflow") of `../skills/setup-project/SKILL.md`, because the Web Core copy already brings its own `AGENTS.md`, `CLAUDE.md`, and `.gitignore`.
- **The brand:** Because Web Core does not know the bases, when copying them declare its design document in `Programs/reglas-diseno-proyecto.mts` with `export const DocumentoDeDiseño = "Bases/Design.md";`. From then on, the design rule compares automatically as soon as that document has values. Its names match `static/css/global.css` one to one. That document's template comes with the same default values as `static/css/global.css`, so if one changes, the other changes.

## On each computer

- **Cloudflare login:** Sign in once per computer with `npx wrangler login`, from the worker folder of any of these projects. Without it, anything using remote resources, such as Cloudflare AI, fails because it never runs locally.
- **Playwright browsers:** The Director installs them from a non-administrator PowerShell window with `cd [worker folder]` followed by `npx playwright install chromium firefox webkit`. Re-download them whenever the Playwright version changes.

## What the project already includes

- **Worktree commands:** `alistar.mjs` and `iniciar.mjs` work without changes in any Web Core project, so there is no need to create them.
- **The Verifier:** `Programs/verificador.mjs` and the structure rules, `Programs/reglas-plantilla.mts`, already come built in. The `verificador` and `reglas` scripts in the worker's `package.json` launch them in the worker folder, where their tools live. In `light` mode, `verificador.mjs` already applies the timing measurement and warning from `../Common/Verifier.md` to vitest tests (excluding test-runner startup).
- **Design rules:** `Programs/reglas-diseno.mts`, as described in `../Common/Verifier.md`, comes built in and enabled in the `reglas` script. It requires using the variables from `static/css/global.css`, and compares them against the brand if the project declared it, as described in "How a project starts". While that document has no values, it only enforces using the variables.
  - **Colors:** Written as 6-character hex without `#`; any other format fails the rule. Alternate theme colors are only compared if `Design.md` includes them, and that theme may only change colors: if it changes a size, spacing, or any other scale value, as a variable or property, the rule fails. In pages, `color-mix()` is allowed when mixing palette variables, or one of them with `transparent`. To lighten or darken a color, mix it with `--color-fondo` or `--color-texto-fuerte` rather than white or black, because those are normally the brand's "white" and "black" and adapt with the theme. A color variable that does not exist in `global.css` fails the rule, including inside a mix.
  - **Sizes, radii, borders, spacing, and widths:** Written as unitless numbers, which the rule converts using `1rem` equal to 16. Full rounding, `--radio-completo`, is not compared because it is the same in every project. For widths, only `--ancho-*` variables are compared.
  - **Fonts, weights, and line heights:** For fonts, only the first name is compared because the rest are fallbacks; weights and line heights are compared as written.
  - **Spacing:** Fine adjustments are written with `calc` on a single variable, and multiplying by -1 is used for negative margins. Viewport-dependent values go in `clamp`, `min`, or `max`, with scale values at their bounds.
  - **Shadows:** A box uses `--sombra-s`, `--sombra-m`, or `--sombra-l`, multiple comma-separated ones, or `none`. The three sizes are unitless px values: horizontal offset, vertical offset, and blur. Their shared color, `--color-sombra`, is hex with opacity, such as `000000 14`, and like states, has one value per theme. Other shadows, such as text shadows, are written with their literal value.
  - **Borders:** A border or outline, such as focus outlines, uses `--borde-s`, `--borde-m`, or `--borde-l` for its thickness, or `0` or `none`, and a color variable for its color.
  - **Disabled opacity:** A disabled control uses `--opacidad-desactivado`; other opacities are written with their literal value. It is written as a percentage without the sign: 0.5 in code is 50 in the document.
  - **Text scale factors:** If web text renders at a different size than those numbers, declare `FactorTamañoTextoEscritorio` (such as 1.25) and `FactorTamañoTextoMóvil` (applied inside `@media (max-width)`) in `Programs/reglas-diseno-proyecto.mts`. Both default to 1 if omitted, and radii, borders, spacing, and widths do not use a factor.
  - **Columns read by the rule:** In each table, the column named `Valor`. In the sizes table, its scale column, which is `Normal` unless `Programs/reglas-diseno-proyecto.mts` declares another via `ColumnaDeLaEscala`, such as `"Compacto"`. A table without either column is not compared.
  - **Scales for other media:** If another medium needs a scale not proportional to the web scale, the sizes table includes it in another column, such as `| Tamaños | Normal | Compacto |`. If a declared column does not exist in any table, the rule fails and reports it.
  - **Other project-specific settings:** Such as an excluded page, also go in `Programs/reglas-diseno-proyecto.mts`, which is loaded only if it exists.
  - **Opting out:** Remove it from the `reglas` script.
  - **A project that already has pages:** Enable it after migrating hardcoded values to variables with `/do-change`.
  - **Its tests:** `Programs/pruebas-reglas-diseno.mts` tests the rule on its own, without looking at the web app. It is not in the Verifier because it can take more than 5 seconds: run it manually whenever the rule is edited, as noted in its first comment.
  - **The original:** Lives in Web Core, and every project using it keeps an identical copy. When it changes, propagate the change to those projects.
- **The contrast test:** `pruebas/interfaz/contraste.interfaz.ts`, as described in `../Common/Verifier.md`, measures with `@axe-core/playwright`. Its thresholds are configured via `ContrasteMínimoTextoNormal` and `ContrasteMínimoTextoGrande`. For axe-core, large text starts at 24 pixels, or around 18.7 pixels in bold (weight 700 or higher).
  - **Which pages it measures:** The routes from `src/rutas.ts` and the core, so any new page is measured automatically. A route that does not render a page, or triggers a side effect when opened, goes in `RutasQueNoSonPáginas`; if missing, the test fails and reports it.
  - **When it runs:** In the Full Verifier, and only in Chromium.
  - **Opting out:** Delete that file and remove the dependency.
- **Basic controls:** `static/css/global.css` includes button, input, link, and focus styles using Web Core's defaults. The first step that touches the UI reworks them into the brand's style, as described in "Controls" in `Design.md`.
- **General TypeScript linter rules:** The original lives in Web Core at `Programs/reglas-typescript.mts`, and every project built from Web Core keeps an identical copy. When they change, propagate the change to the Web Core projects listed in `~/.agentic-work/Projects.md`.

## Style rules

If the Director has linter style rules in `~/.agentic-work/reglas-estilo.mts`, they are copied to `Programs/reglas-estilo.mts` in the project (as described in `../Common/Verifier.md`) and committed to the repository as part of the project's rules. When publishing a copy for others with `Copy.mjs`, that file is included by default along with the rest of the code in git, so if you do not want to publish it, exclude it in the public copy.

## Focused tests

In the "Verifier" subsection of the project's `AGENTS.md`, focused tests can also be run with `npx vitest related --run src/file.ts`, which runs all tests that import that file, even indirectly.

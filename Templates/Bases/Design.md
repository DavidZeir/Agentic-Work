# Design

> **Note for AI:** This template is unfilled. Everything inside double square brackets is filled in with the Director, as explained in the common file "Fill Templates" of Agentic Work. When none remain, delete this notice.

> **Note:** `Design.md` is this project's design guide and does not need to follow Google's DESIGN.md format, though it can complement it.

What identifies the project and how it looks across all its media: its essence, voice, logo, colors, typography, spacing, and shapes, along with the rules its pieces follow. Its pages and all its copy, such as emails and messages, follow it, and any design change preserves its essence.

Brand and design live together in this document. If the project handles them with separate teams, one for brand and another for products, it can be split into two.

This document stores only what applies to the entire project: what its pieces share, such as the palette, typography, and control rules. The design of something that lives in a single place, such as the screens of a one-off feature or the packaging of a single product, goes in that area's document and is only linked from here. That keeps this document from growing with details not needed by someone working on another piece. Something that lives in one place today, but is part of the brand image and may be reused in other pieces later, such as an illustration or a background pattern, does belong here.

Values live only in the tables, where the Verifier compares them against the code. The rest of the document names the variable, such as `color-primary` or `space-m`, and does not repeat its number, because a loose number becomes stale when the code changes and nobody checks it.

## Essence

[[What the brand is and how it should feel: what it conveys, its personality, and what it never wants to look like. Decided by the Director.]]

**In a few words:** [[The words that describe it, such as trustworthy, approachable, or refined. Decided by the Director.]]

**Recognizable at a glance by:** [[What makes it recognizable, such as its colors, background, or headings. Decided by the Director.]]

**Style:** [[How its controls look, such as buttons and inputs. For example: flat, with solid colors and no shadows; soft elevation, with gentle shadows; glass, translucent over a blurred background; neobrutalist, with thick borders and hard shadows; clay, with soft volume; or another style that fits the project better. Decided by the Director: show them a page with a button and an input made in each style so they can compare.]]

## General guidelines

The rules followed by every piece of the project, in any medium, such as a web page, an image, or a video.

[[Design rules that apply to the whole project, one per line, each with its reason. Decided by the Director. For example: the most important element in each piece stands out the most, the same case is always solved the same way, groups are separated with space before lines or boxes, or only the text needed to understand is shown.]]

## Voice and tone

[[How the brand speaks: formal or casual, serious or approachable, technical or plain, with example phrases. Decided by the Director.]]

## Logo

[[Its versions and where each one is used. Decided by the Director.]]

## Colors

All of them are required, using the same names as in the code. Each value is a 6-character hex code without `#`, such as `00ffff`, so the Verifier can compare it against the code, and the shadow color also includes its opacity as a percentage without the percent sign, such as `000000 14`. Only what is in these tables is checked. The names describe the role of each color, and where each one is used is defined in the section for each medium, such as "The web".

| Brand | Value |
|---|---|
| `color-primary` | [[Decided by the Director]] |
| `color-primary-light` | [[Calculated by the AI]] |
| `color-primary-dark` | [[Calculated by the AI]] |
| `color-on-primary` | [[Calculated by the AI]] |
| `color-secondary` | [[Decided by the Director]] |
| `color-secondary-light` | [[Calculated by the AI]] |
| `color-secondary-dark` | [[Calculated by the AI]] |
| `color-on-secondary` | [[Calculated by the AI]] |
| `color-tertiary` | [[Decided by the Director]] |
| `color-tertiary-light` | [[Calculated by the AI]] |
| `color-tertiary-dark` | [[Calculated by the AI]] |
| `color-on-tertiary` | [[Calculated by the AI]] |

| Neutrals | Value |
|---|---|
| `color-background` | [[Decided by the Director]] |
| `color-background-light` | [[Calculated by the AI]] |
| `color-background-dark` | [[Calculated by the AI]] |
| `color-background-secondary` | [[Calculated by the AI]] |
| `color-background-inverted` | [[Set by the AI. Starts with color-text-strong.]] |
| `color-text` | [[Decided by the Director]] |
| `color-text-strong` | [[Calculated by the AI]] |
| `color-text-muted` | [[Calculated by the AI]] |
| `color-text-inverted` | [[Set by the AI. Starts with color-background-dark.]] |
| `color-border` | [[Decided by the Director]] |
| `color-border-subtle` | [[Calculated by the AI]] |
| `color-border-strong` | [[Calculated by the AI]] |
| `color-selection` | [[Calculated by the AI: blends one of the brand colors with color-background so color-text remains clearly readable on top.]] |

[[Each status and shadow color comes with two options, one for a light theme and one for a dark theme. Calculated by the AI: keep the one for the brand's primary theme.]]

| Statuses | Value |
|---|---|
| `color-success` | [[Light: 2a7349. Dark: 6fce9a.]] |
| `color-success-background` | [[Light: e4f3ea. Dark: 16291f.]] |
| `color-success-border` | [[Light: 87b39a. Dark: 437c5d.]] |
| `color-warning` | [[Light: bf5b00. Dark: f0a859.]] |
| `color-warning-background` | [[Light: fbf0d9. Dark: 2e2211.]] |
| `color-warning-border` | [[Light: dda66d. Dark: 8f6535.]] |
| `color-error` | [[Light: c0392b. Dark: f08b80.]] |
| `color-error-background` | [[Light: fbe6e3. Dark: 321714.]] |
| `color-error-border` | [[Light: de9087. Dark: 91514a.]] |
| `color-info` | [[Light: 2b6cb0. Dark: 7fb5ee.]] |
| `color-info-background` | [[Light: e6f0fa. Dark: 14233a.]] |
| `color-info-border` | [[Light: 89aed5. Dark: 4a6c94.]] |

| Shadow color | Value |
|---|---|
| `color-shadow` | [[Light: 000000 14. Dark: 000000 45.]] |

### Alternative color theme

Optional: this is the dark theme if the brand is light, or the light theme if the brand is dark. Only neutrals, statuses, and the shadow color change, because brand colors stay the same in both themes so the brand stays recognizable. If this table is filled in, the Verifier compares its colors against the code. If left empty, it skips them.

[[Whether there is an alternative color theme is decided by the Director: ask them, and if they do not want one, leave the table empty. If they do, each status and the shadow color take the option for this theme.]]

| Alternative theme | Value |
|---|---|
| `color-background` | [[Calculated by the AI]] |
| `color-background-light` | [[Calculated by the AI]] |
| `color-background-dark` | [[Calculated by the AI]] |
| `color-background-secondary` | [[Calculated by the AI]] |
| `color-background-inverted` | [[Set by the AI. Starts with color-text-strong.]] |
| `color-text` | [[Calculated by the AI]] |
| `color-text-strong` | [[Calculated by the AI]] |
| `color-text-muted` | [[Calculated by the AI]] |
| `color-text-inverted` | [[Set by the AI. Starts with color-background-dark.]] |
| `color-border` | [[Calculated by the AI]] |
| `color-border-subtle` | [[Calculated by the AI]] |
| `color-border-strong` | [[Calculated by the AI]] |
| `color-selection` | [[Calculated by the AI: blends one of the brand colors with color-background so color-text remains clearly readable on top.]] |
| `color-success` | [[Light: 2a7349. Dark: 6fce9a.]] |
| `color-success-background` | [[Light: e4f3ea. Dark: 16291f.]] |
| `color-success-border` | [[Light: 87b39a. Dark: 437c5d.]] |
| `color-warning` | [[Light: bf5b00. Dark: f0a859.]] |
| `color-warning-background` | [[Light: fbf0d9. Dark: 2e2211.]] |
| `color-warning-border` | [[Light: dda66d. Dark: 8f6535.]] |
| `color-error` | [[Light: c0392b. Dark: f08b80.]] |
| `color-error-background` | [[Light: fbe6e3. Dark: 321714.]] |
| `color-error-border` | [[Light: de9087. Dark: 91514a.]] |
| `color-info` | [[Light: 2b6cb0. Dark: 7fb5ee.]] |
| `color-info-background` | [[Light: e6f0fa. Dark: 14233a.]] |
| `color-info-border` | [[Light: 89aed5. Dark: 4a6c94.]] |
| `color-shadow` | [[Light: 000000 14. Dark: 000000 45.]] |

## Typography

Its three fonts, weights, line heights, and size scale. Fonts are listed by name, such as Georgia, and weights, line heights, and sizes as unitless numbers, as in a design tool, so the Verifier can compare them against code in any technology.

| Typography | Value |
|---|---|
| `font-display` | [[Decided by the Director]] |
| `font-body` | [[Decided by the Director]] |
| `font-mono` | ui-monospace |
| `weight-normal` | 400 |
| `weight-semibold` | 600 |
| `weight-bold` | 700 |
| `line-height-s` | 1.2 |
| `line-height-m` | 1.5 |
| `line-height-l` | 1.7 |

| Sizes | Normal |
|---|---|
| `text-3xl` | 48 |
| `text-2xl` | 32 |
| `text-xl` | 24 |
| `text-l` | 20 |
| `text-m` | 16 |
| `text-s` | 14 |
| `text-xs` | 12 |

If a medium needs another, tighter scale, the sizes table gets another column, such as `| Sizes | Normal | Compact |`. Each medium's design rule checks the column configured for it, and if none is configured, it checks Normal.

### Text styles

What each text level uses, referencing the names from the tables in this document. Each project adds or removes levels as needed.

| Style | Font | Weight | Size | Line height | Color |
|---|---|---|---|---|---|
| Main heading | `font-display` | `weight-bold` | `text-2xl` | `line-height-s` | `color-text-strong` |
| Secondary heading | `font-display` | `weight-bold` | `text-xl` | `line-height-s` | `color-text-strong` |
| Subheading | `font-display` | `weight-bold` | `text-l` | `line-height-s` | `color-text-strong` |
| Body text | `font-body` | `weight-normal` | `text-m` | `line-height-m` | `color-text` |
| Code | `font-mono` | `weight-normal` | `text-m` | `line-height-m` | `color-text` |

## Spacing

The spacing scale, which defines how airy or compact the brand is. Values are unitless numbers so the Verifier can compare them against the code.

[[The written spacing values are the medium scale. Decided by the Director: mention that they can also be more compact, with 2, 4, 6, 8, 12, 16, 20, 24, and 32, or airier, with 6, 8, 12, 16, 20, 24, 32, 48, and 64.]]

| Spacing | Value |
|---|---|
| `space-3xs` | 4 |
| `space-2xs` | 6 |
| `space-xs` | 8 |
| `space-s` | 12 |
| `space-m` | 16 |
| `space-l` | 20 |
| `space-xl` | 24 |
| `space-2xl` | 32 |
| `space-3xl` | 48 |

If a measurement falls between two steps and neither looks right, create an intermediate step that adds one step and a smaller one and states it in its name, such as `space-xl-plus-3xs`, which is `space-xl` plus `space-3xs`. Place it in this table between its two neighbors. For anything smaller than the first step, a fine adjustment with `calc` is enough.

Which step goes in each case, using the code name such as `space-m`, so the same case always gets the same spacing. Each project adds or removes cases as needed.

| Case | Space |
|---|---|
| Between sections | `space-2xl` on mobile and `space-3xl` on desktop |
| Between a heading and its text | `space-s` |
| Between paragraphs | `space-m` |
| Inside a button | `space-xs` top and bottom, and `space-l` left and right |
| Between an icon and its text | `space-xs` |

## Shapes and icons

Border radii, borders, and shadows are unitless numbers so the Verifier can compare them against the code. Each shadow lists its horizontal offset, vertical offset, and blur radius.

[[How borders, shadows, and icon style look. Decided by the Director.]]

[[The written radii are the medium scale. Decided by the Director: mention that they can also be sharp, with 0, 0, and 0, or heavily rounded, with 8, 16, and 24.]]

| Border radii | Value |
|---|---|
| `radius-s` | 4 |
| `radius-m` | 8 |
| `radius-l` | 12 |

| Borders | Value |
|---|---|
| `border-s` | 1 |
| `border-m` | 2 |
| `border-l` | 4 |

[[The written shadows are the medium scale. Decided by the Director: mention that they can also be no shadows, with 0 0 0, or hard shadows with no blur, such as 2 2 0, 4 4 0, and 8 8 0.]]

| Shadows | Value |
|---|---|
| `shadow-s` | 0 1 2 |
| `shadow-m` | 0 4 12 |
| `shadow-l` | 0 12 32 |

## Interface

What all project media share, such as the web or an app. What is specific to each one, such as its dimensions, lives in its own section.

### Guidelines

- **Supporting explanations behind an (i) icon:** Whenever something needs explanation, use an (i) icon instead of a paragraph on screen. What the user needs to avoid mistakes, such as a field format, stays visible.
- **Selected text:** Uses `color-selection` as the background with `color-text` as the foreground, consistently across all media, instead of the browser or OS default. The text color is fixed because, with only a background change, muted text would lose contrast.

### Controls

The base controls are button, input, and link, with their states such as focus and disabled, following "Style" in "Essence". Every new control derives from them, using the same borders, radii, shadows, and padding so everything looks like part of the same family, and is only created when a step needs it. This list describes each one briefly using variable names without repeating their numbers, such as `color-primary` or `radius-s`: any new control shared across pieces is added here, and one that lives in a single place goes in that place's document and is linked from here.

- **Button:** [[Briefly, its background, text, border, radius, and shadow, and how it changes on hover, press, focus, and disabled. Calculated by the AI in the first step that touches the interface: it builds the controls in "Style" from "Essence", or rebuilds existing ones, and shows them to the Director.]]
- **Input:** [[Same as button, for a text input, including its error state. Calculated by the AI alongside the button.]]
- **Link:** [[Its color and underline, and how it changes on hover and focus. Calculated by the AI alongside the button.]]

All disabled controls dim with the same opacity, as a percentage without the percent sign, so the Verifier can compare it against the code.

| Controls | Value |
|---|---|
| `opacity-disabled` | 50 |

## The web

What is specific to the project's web pages. What is shared with other media is in "Interface". If the project has other media, such as an app, graphic pieces, or videos, each gets its own section with the same structure.

### Guidelines

- **Supporting explanations:** The explanation opens on tap or click of the (i) icon, and also with the keyboard, not only on hover, which does not exist on a phone.

### Content width

The maximum width of page content, as a unitless number so the Verifier can compare it against the code.

| The web | Value |
|---|---|
| `content-width` | 1120 |

### Visual direction

[[How the brand is applied to pages: layout, heading hierarchy, and components. Filled in with `/explore-web-design` or with the Director.]]

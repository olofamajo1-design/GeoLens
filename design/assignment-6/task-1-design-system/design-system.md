# GeoLens — Design System

**Style guide:** [components.html](../../components.html) (open it in a browser) · **Styles:** [components.css](../../components.css) · **Tokens:** [tokens.css](../../tokens.css)

Screenshot: style-guide.png (in this folder)

![GeoLens style guide at 1280px, light theme](style-guide.png)

The page shows the wordmark, all 18 colour tokens, the type scale, the spacing scale, buttons (primary, secondary, disabled, loading), a text input with an error state, a story card, the navigation bar, the four verification badges and two alerts. I checked it at 375px, 768px and 1280px in light and dark: no sideways scrolling, one `h1` with an `h2` per section, every button and link at least 44px tall, a visible focus ring on all 13 focusable elements, and a menu button on phones that opens the links and closes with Escape.

## Does it feel calm, fair and clear?

- **Calm:** mostly yes. A pale neutral background, plenty of space and only one strong colour make the page quiet; the large grey image placeholder on the story card is the loudest thing on it.
- **Fair:** yes for the badges: every status has a word and an icon, and Unverified and Unknown get the same quiet grey, so no status is shown louder than it should be. Confirmed (green) and Disputed (amber) do stand out more, which is intended.
- **Clear:** yes in both themes. In light, navy headings, teal links and plain body text are easy to tell apart. In dark, headings and the primary button are now a pale blue-grey (#cfe0ef) and teal is kept for links and the focus ring only, so the main button and the links no longer look alike. (Before this fix, everything important in dark mode was the same teal.)

## Hard-coded values found and replaced

I wrote both files with tokens from the start, then scanned them for any colour (hex, `rgb()`, colour names) or number with a unit (`px`, `rem`, `em`, `%`, `s`, `deg`) that is not a `var(--…)` token. The first scan found 22. I then added two border tokens to tokens.css (`--border-thin: 1px`, `--border-thick: 2px`) and replaced every border width with them.

| File | Hard-coded values found | Replaced with a token | Left as they are (no matching token) |
|---|---|---|---|
| components.css | 22 | 16 | 6 |
| components.html (style attributes) | 0 | 0 | 0 |
| **Total** | **22** | **16** | **6** |

What was replaced:

| Value | How many | Replaced with |
|---|---|---|
| `1px` border width | 12 | `var(--border-thin)` |
| `2px` border width (error input, spinner, active nav link, alert icon) | 4 | `var(--border-thick)` |

The 6 values left in `components.css`, each marked with a `/* no token */` comment:

| Value | How many | Why there is no token |
|---|---|---|
| `768px` and `1280px` breakpoints | 2 | CSS variables cannot be used inside `@media` rules |
| `16 / 9` image ratio | 2 numbers | a shape ratio, not a size |
| `0.8s` spinner speed and `360deg` turn | 2 | tokens.css has no motion tokens |

No colour, font size, spacing, border width or radius is hard-coded anywhere.

## What is a design token, and why does it save time?

A design token is a named design decision, such as `--color-accent` or `--space-4`, stored once in tokens.css and used by every component instead of a raw value. Changing the token changes the whole site at once, so a colour, size or spacing change is made in one place and cannot drift between pages. The check found 22 hard-coded values and replaced 16 of them (all the border widths) with two new tokens; the 6 that remain are 2 breakpoints, the 16:9 image ratio and the spinner's speed and turn, which have no token.

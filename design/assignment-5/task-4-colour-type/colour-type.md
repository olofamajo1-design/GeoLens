# GeoLens — Colour and Typography

These choices follow the brand personality: **calm, fair, clear** ([brand.md](../task-3-brand/brand.md)). The values live in [design/tokens.css](../../tokens.css), and every ratio below comes from running `node design/contrast-check.mjs design/tokens.css`.

## Colour palette

| Role | Hex code | Where I will use it |
|---|---|---|
| Primary | #12334f | Masthead, primary buttons, headings |
| Accent (use sparingly) | #08777b | Links, active nav tab, focus outline |
| Neutral: background | #f4f6f8 | Page background |
| Neutral: surface or border | #ffffff / #d8e0e7 | Cards and the Quick Brief box / dividers and card borders |
| Neutral: text | #112c44 (body), #526477 (muted) | Body copy / dates, captions, metadata |
| Success / warning / error | #1b7a3d / #8a5a00 / #b42318 | Confirmed / Disputed / form errors. Unverified and Unknown use #526477. Always with a word and an icon. |

Note: roughly 60% neutral (background, surface, text), 30% primary navy, 10% teal accent.

## Contrast tests (normal text 4.5:1, large text 3:1)

| Text colour on background colour | Ratio | Pass? | If it failed, my fix |
|---|---|---|---|
| Body text #112c44 on page #f4f6f8 | 13.21:1 | ✅ Pass | — |
| Heading #12334f on page #f4f6f8 (large text) | 12.02:1 | ✅ Pass | — |
| Button text #ffffff on primary #12334f | 13.03:1 | ✅ Pass | — |
| Error text #b42318 on page #f4f6f8 | 6.07:1 | ✅ Pass | — |
| Muted text #526477 on page #f4f6f8 | 5.62:1 | ✅ Pass | — |
| Accent link #08777b on page #f4f6f8 | 4.93:1 | ✅ Pass | — |
| Confirmed #1b7a3d on its tint #e7f4ec | 4.76:1 | ✅ Pass | — |
| Disputed #8a5a00 on its tint #fdf3e1 | 5.39:1 | ✅ Pass | — |
| Error #b42318 on its tint #fdecea | 5.75:1 | ✅ Pass | — |
| Unverified/Unknown #526477 on its tint #eef1f4 | 5.37:1 | ✅ Pass | — |
| Dark: body text #f0f5fa on page #0c1824 | 16.34:1 | ✅ Pass | — |
| Dark: heading #cfe0ef on page #0c1824 (large text) | 13.28:1 | ✅ Pass | — |
| Dark: button text #0c1824 on primary #cfe0ef | 13.28:1 | ✅ Pass | — (was #0c1824 on teal #65ded5: 11.06:1, see note below) |
| Dark: accent link #65ded5 on page #0c1824 | 11.06:1 | ✅ Pass | — |
| Dark: Confirmed #6fd39a on #e7f4ec | 1.62:1 | ❌ Fail | Added a dark tint `--color-success-bg: #133a2b` → **6.87:1** ✅ |
| Dark: Disputed #f2c14e on #fdf3e1 | 1.53:1 | ❌ Fail | Added a dark tint `--color-warning-bg: #3a2f12` → **7.84:1** ✅ |
| Dark: Error #ff8a80 on #fdecea | 2.00:1 | ❌ Fail | Added a dark tint `--color-error-bg: #3d1d1f` → **6.60:1** ✅ (error alert body text: 1.04:1 → **13.74:1**) |
| Dark: Unverified/Unknown #b0c0d0 on #eef1f4 | 1.64:1 | ❌ Fail | Added a dark tint `--color-neutral-status-bg: #1d3044` → **7.25:1** ✅ |

Why the dark status pairs failed: the dark theme changed the status *text* colours to light ones but kept the light *background* tints, so light text sat on light backgrounds. The fix gives each status a dark background in the dark theme; the light theme is unchanged.

Dark-mode hierarchy fix: dark `--color-primary` was the same teal as the accent (#65ded5), so headings, primary buttons and links all looked alike and the accent was no longer "used sparingly". Dark primary is now a pale blue-grey (#cfe0ef) for headings and primary buttons, and teal is kept for links and the focus ring only. This was a hierarchy fix, not a contrast fix: both versions pass, and headings and button text go from 11.06:1 to 13.28:1.

Border #d8e0e7 is decorative (not text), so the 4.5:1 rule does not apply. WebAIM spot-check of three pairs (body text, button text, accent link), done on 30 November 2026 on webaim.org/resources/contrastchecker: body text #112c44 on #f4f6f8 = 13.2:1 (Pass), button text #ffffff on #12334f = 13.02:1 (Pass), accent link #08777b on #f4f6f8 = 4.92:1 (Pass). All three pass WCAG AA for normal text and match the script results; WebAIM cuts the ratio off after two decimals while my script rounds it, so the last digit can differ by 0.01 (for example 13.2084 shows as 13.20 on WebAIM and 13.21 in the script).

## Typography

| Item | My choice |
|---|---|
| Heading font and body font (Google Fonts) | Source Serif 4 (bold) for headings: serious and newspaper-like, so it feels trustworthy. Inter (regular and bold) for body text: very readable on phones. |
| My type scale (sizes in px) | 12, 14, 16, 20, 24, 32, 40. Body 16px, line height 1.5, max line length about 68 characters. |

## Dark theme (stretch)

A dark palette is included in [tokens.css](../../tokens.css) (`[data-theme="dark"]`); after adding dark backgrounds for the four status colours and giving headings and primary buttons their own pale blue-grey (#cfe0ef), all 18 checked pairs pass in dark mode, from 6.60:1 (error on its tint) to 16.34:1 (body text on page); headings and primary buttons are 13.28:1 and teal links 11.06:1.

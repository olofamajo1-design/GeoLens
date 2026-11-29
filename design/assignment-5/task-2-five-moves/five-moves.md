# GeoLens — Five Design Moves

I improved the GeoLens reader using five design fundamentals, one at a time. I only changed CSS (`app/styles.css`): no new features, routes, components or text. No `.tsx` file needed changing, because every screen already had exactly one `h1`.

## Before and after

**Before:**

![GeoLens article page before the five moves](before-article.png)

**After:**

![GeoLens article page after the five moves](after-article.png)

Both screenshots show the same page (`/articles/lagos-waterfront`) at the same desktop width (1440px), so they can be compared directly.

## The five moves

| Move | What I changed (be specific) | Quick rule I applied |
|---|---|---|
| **Hierarchy** | The "Breaking News" label had a solid red background (`#c62828`) with white text, so it competed with the headline. It now has dark text on the white banner, with a thin divider line. Only the small ● dot is still red. On the error page, "Try again" and "Back to homepage" were both main buttons; now the second button in a row uses the secondary style. Every screen already had one `h1`. | One main heading, one main button per screen |
| **Spacing** | I added six tokens to `:root` (`--space-1: 4px` to `--space-12: 48px`) and replaced every margin, padding and gap with the nearest one, including the values inside `clamp()`. Examples: `.45rem` and `.65rem` → `--space-2` (8px), `.85rem` and `1.15rem` → `--space-4` (16px), `1.35rem` → `--space-6` (24px), `2.6rem` → `--space-12` (48px). | Scale of 4, 8, 16, 24, 32, 48 px |
| **Alignment** | The article intro (800px wide), image (1080px) and body copy (740px) were each centred separately, so they had three different left edges. They now sit in one 800px column with one left edge. Body text and the summary are capped at `68ch` (about 70 characters a line). Related items are grouped: date line 8px under the summary, caption 8px under the image, 32px between the image and the body and between sections. | Left edge, related items grouped |
| **Contrast** | I wrote `design/contrast-check.mjs`, which reads the colour tokens from `app/styles.css` and checks 16 text/background pairs in light and dark themes. Every pair passes 4.5:1; the lowest is white on the primary button (4.80:1). I turned the hard-coded tagline colour (`#d1dce6`) and masthead border colours into tokens (`--on-masthead-muted`, `--masthead-line`) so the script can check them. | At least 4.5 to 1 for normal text |
| **Consistency** | One primary button style (`.button`) and one secondary style (`.button-quiet`), with the same height, corners and font. The hard-coded hover colour `#065c60` is now the `--secondary-hover` token. A new `--tap-min: 44px` token sets the minimum height of buttons, inputs, selects, the menu button, masthead links and theme button, mobile nav links, the breaking-news link, timeline rows and standalone links such as "See all". These were 38–42px before. | One font, one primary button style |

**Note on fonts:** the rule above says one font; the course allows at most two. The reader uses two font families, Georgia for headings and the system sans-serif for body text. I kept this pairing, because a serif headline over a plain body font is a familiar, trustworthy news style.

## Contrast results, before → after

Checked with `node design/contrast-check.mjs`. WCAG AA needs at least 4.5:1 for normal text.

| Text on background | Where it is used | Before (light / dark) | After (light / dark) |
|---|---|---|---|
| Ink on page background | Body copy, headings | 13.21 / 16.34 | 13.21 / 16.34 |
| Ink on surface | Cards, Quick Brief, nav | 14.31 / 14.19 | 14.31 / 14.19 |
| Muted on page background | Summary, meta, captions | 5.62 / 9.64 | 5.62 / 9.64 |
| Muted on surface | Card summaries and dates | 6.09 / 8.37 | 6.09 / 8.37 |
| Accent on page background | Eyebrows, links | 4.93 / 11.06 | 4.93 / 11.06 |
| Accent on surface | Active nav link, trending numbers | 5.34 / 9.61 | 5.34 / 9.61 |
| Accent on accent wash | "Synthetic preview" label, pressed button | 4.81 / 7.75 | 4.81 / 7.75 |
| Ink on accent wash | Verification note | 12.90 / 11.45 | 12.90 / 11.45 |
| White on `--secondary` | Primary button | 4.80 / 4.80 | 4.80 / 4.80 |
| White on hover colour | Primary button on hover | 7.76 / 7.76 (hard-coded) | 7.76 / 7.76 (`--secondary-hover`) |
| **Breaking News label** | Banner above the top stories | **White on red `--breaking`: 5.62 / 5.62** | **Ink on surface: 14.31 / 14.19** |
| Tagline on masthead | Tagline, footer text | 9.36 / 10.31 | 9.36 / 10.31 |
| White on masthead | Masthead links and logo | 13.03 / 14.35 | 13.03 / 14.35 |
| Logo accent on masthead | "AI" in the logo, masthead hover | 8.13 / 8.95 | 8.13 / 8.95 |
| Timeline time | Dates in the article timeline | 4.93 / 11.06 | 4.93 / 11.06 |
| Input placeholder | Search box | 6.09 / 8.37 | 6.09 / 8.37 |

Every pair passed before and still passes, so no colour needed fixing. The only changed result is the Breaking News label, which now has much stronger contrast and no longer pulls the eye away from the headline.

## Reflection

**Which change made the biggest difference, and why? What would I do next to make it feel more trustworthy to my persona?**

Putting the article intro, image and body copy into one column with a single left edge made the biggest difference. Before, the three parts started at three different points, so the page felt loose; now the eye runs straight down from the headline to the Quick Brief and the reading line is a comfortable width. To make it feel more trustworthy to my persona, I would next add a verification badge (word plus icon) beside each key claim and turn the plain-text source list into clickable sources with the publisher and date, so readers can see where every statement comes from.

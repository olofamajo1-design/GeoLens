# GeoLens — Design Inspiration Critique

Both screenshots are from Ground News, a direct competitor (see docs/competitors.md).

## Critique

| Screenshot (app or site) | Fundamentals it uses well, with a specific example | One thing that could be better |
|---|---|---|
| **Ground News story page** (desktop, dark mode) | **Hierarchy:** the headline is the biggest, boldest text, so the eye lands on it first. The publish time and location sit small above it, and the summary bullets are a clear step down in size. **Layout and alignment:** two columns. The metadata, headline, Left/Center/Right tabs and bullets share one left edge. In "Coverage Details", labels are left-aligned and numbers right-aligned, so it reads like a neat table. | **Line length is too long.** Each summary bullet runs across a wide column, about 20 words a line, which is tiring to read. The wall of colourful publisher logos also competes with the headline. |
| **Ground News mobile app** (two phone screens) | **Consistency:** both screens use the same bottom bar (Home, Video, Blindspot, Following, Map), each with an icon and a label, plus the same cream background, black type and Left/Center/Right colours. **Spacing:** on the feed, the image, source row ("Center · The Hill · 48 sources"), headline and location/time line are evenly spaced, so each card is easy to scan. | **It relies on colour alone.** The "Bias Distribution" columns have no Left/Center/Right labels, so a colour-blind reader, or someone reading in bright sun, can't tell them apart. The pale pink empty column also has weak contrast. |

## How I want GeoLens to feel

I want my product to feel **calm and trustworthy** like **the Ground News story page**, because my user **finds news through noisy social-media feeds, worries about bias, and needs to see where a claim comes from before believing it.**

## What GeoLens will borrow and avoid

| Borrow | Avoid |
|---|---|
| One dominant headline, then a short bulleted summary (our Quick Brief) | Long text lines. Keep body copy to about 65–75 characters a line. |
| An honest AI disclosure and a "Does this summary seem wrong?" feedback link | Meaning shown by colour alone. Every verification status (Confirmed, Disputed, Unverified, Unknown) gets a word and an icon. |
| Mobile bottom navigation with an icon and a label | Walls of logos that compete with the story |
| A neutral background with one strong text colour | Bias scores for publishers. GeoLens shows each claim with its source and status. |

## Screenshots

**Ground News story page (desktop, dark mode):**

![Ground News story page in dark mode: headline, AI summary bullets and Coverage Details sidebar](ground-news-story-page.jpg)

**Ground News mobile app (two phone screens):**

![Ground News mobile app: Bias Distribution screen and Top Stories feed](ground-news-mobile.jpg)

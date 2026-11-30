# GeoLens — Design Critique and Refinement

**Key screen:** "Who says what" ([accounts.html](../../screens/accounts.html)), which serves PRD FR-03 (competing accounts) and FR-04 (verification status).
**Review used:** a review by Claude in Antigravity, used instead of a browser chat. I checked each problem against [docs/PRD.md](../../../docs/PRD.md) and the [brand sheet](../../assignment-5/task-3-brand/brand.md) (calm, fair, clear).

## The five problems and what I did

| # | Problem reported (Review by Claude in Antigravity, used instead of a browser chat) | Fixed? (Yes / No / Disagree) | What I did, or why I disagree |
|---|---|---|---|
| 1 | **Clarity:** the status labels can read as taking sides (⚠ Disputed on one card, ? Unverified on the other), and the screen has no legend. | **Yes** | I agreed: FR-04 says "A legend explains each status", and the brand says "never take sides". Each pair of conflicting claims now shares one status (point 1: both ⚠ Disputed, point 2: both ? Unverified), so neither side looks shakier. I added "What the labels mean" with all four statuses. The shared-status rule is my choice for this sample; real statuses will depend on the evidence. |
| 2 | **Hierarchy:** the evidence is the quietest part of each card. "Who" is only a country, and the source is a bare grey `[2]` that is not a link. | **Yes** | I agreed: FR-03 says each account "names who claims it and links to their source", and the brand says to say "who claims what, and where it comes from". Each card now shows who claims it (`[Sample official / outlet] for Ukraine`, placeholder text) and a labelled link, `Source 2: [Publisher name]`, 44px tall, that opens that numbered item on the Sources screen and highlights it. The status badge now sits beside "Ukraine says" at the top of the card, so the reader sees how sure we are before reading the claim. |
| 3 | **Mobile usability:** the screen is long, the summary and the button are far from the top, and stacked cards are hard to compare. | **Partly** | The length is real, but I kept the stacked cards (side by side is too cramped at 375px) and the single summary and button at the end, as planned. I added a one-line "Where they disagree" at the top of each point, so the main difference is seen first. The cost: the screen got longer (1,454px to 2,154px) because of the new legend and the extra lines on each card, so the button is now further down. I'd shorten it next (for example, move the legend). |
| 4 | **Accessibility:** a heading list reads "Ukraine says, Russia says, Ukraine says, Russia says" with no point context, and the source numbers have no destination. | **Yes** | I agreed. The card headings look the same but now have the accessible names "Point 1: Ukraine says", "Point 1: Russia says", "Point 2: Ukraine says" and "Point 2: Russia says" (checked in the accessibility tree). The source links now have descriptive text and a real destination. |
| 5 | **Spacing:** the grey boxes look alike, and the gaps and type sizes are too close together. | **No** | This is the lowest severity. Real content will change the lengths and the spacing, so it isn't worth changing before then. The "Design sample" box is the standard alert used on every screen, so restyling it only here would make the screens inconsistent. |

## Before and after (375px wide)

| Before | After |
|---|---|
| ![Who says what before the fixes](before-accounts.png) | ![Who says what after the fixes](after-accounts.png) |

## On my key screen, what is the first thing the eye goes to? Is it the right thing?

In the after screenshot my eye goes first to the big "Who says what" title, then to the "Disputed point" heading and the teal-barred "Where they disagree" line, and only third to the two account cards. That is mostly the right order, because the title says what the page is for and the one-line difference tells me what to look for in the cards, though the cards (the real content) could pull the eye sooner. This is my own reading of the screenshot, not a test with a real reader.

## What changed in the files

- [accounts.html](../../screens/accounts.html): shared status per pair, the legend, the "who" line, source links, status badge beside the heading, hidden point context in the card headings, and the one-line disagreement per point.
- [sources.html](../../screens/sources.html): an `id` on each source (`source-1` to `source-4`) so the links can land on the right item, which is highlighted.
- [screens.css](../../screens/screens.css): four small additions using tokens only (`.account-head`, `.account-who`, `.point-summary` and the highlight for the linked source).

After the changes I re-ran the checks on all four screens at 375, 768 and 1280px: no sideways scrolling, every button and link at least 44px tall, text contrast at least 4.5:1, tab order and focus rings correct, and all links working.

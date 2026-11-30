# GeoLens — MVP Screens

Four phone-first screens for the Russia–Ukraine war explainer (the PRD's test story), built from the [screen plan](../../assignment-5/task-5-screens-plan/screens-plan.md) with the [design tokens](../../tokens.css) and [components](../../components.css). Open them from the [design/screens/](../../screens/) folder, starting with [quick-brief.html](../../screens/quick-brief.html).

All text is clearly marked placeholder text, such as `[Sample claim — to be sourced]`, `[date]` and `[Publisher name]`. No fact, figure, quote or source name about the war has been invented, and every screen carries a "Design sample: placeholder text, not yet fact-checked" notice.

## The four screens

| # | File name | Purpose | Primary action | PRD Must it serves | Looks right on a phone? |
|---|---|---|---|---|---|
| 1 | [quick-brief.html](../../screens/quick-brief.html) | Understand in 30 seconds what is happening, how sure we are of each point, and that a person has reviewed the page | **See how we got here** | FR-01 Quick Brief, FR-04 Verification status, FR-06 Mobile, FR-07 Content labelling | Yes |
| 2 | [timeline.html](../../screens/timeline.html) | Understand why it is happening: the background and five dated events that led to it | **Compare what each side says** | FR-02 Historical background and timeline | Yes |
| 3 | [accounts.html](../../screens/accounts.html) | See what each side claims in two disputed points, who claims it, where they agree and disagree, and the status of each claim | **Check the sources** | FR-03 Competing accounts, FR-04 Verification status | Yes |
| 4 | [sources.html](../../screens/sources.html) | Open the original evidence behind every numbered claim, then save the story | **Save this story** | FR-05 Source references (Save reuses FR-12, already built) | Yes |

03-accounts.png shows the screen after the Task 4 critique fixes.

"Looks right on a phone" means: I checked each screen at 375px wide with a script in Edge and looked at its screenshot below. I have not tried them on a real phone.

## Responsive checklist

Checked on every screen at 375px, 768px and 1280px.

- [x] **No sideways scrolling.** The page is never wider than the screen (0px overflow on all four screens at all three widths).
- [x] **Buttons and links at least 44px tall.** Every visible button and link was measured; none is under 44px, including the back links and "Open source".
- [x] **Body text readable without pinching.** Body text is 16px (the summary is 20px). Smaller labels (the eyebrow and the status badges) are 14px.
- [x] **One clear primary action.** Each screen has exactly one primary button, full width on a phone: "See how we got here", "Compare what each side says", "Check the sources" and "Save this story".

Also checked:

- **Keyboard:** each screen tabs in reading order with a visible focus ring, the skip link works, and the menu opens and closes with Enter, Space and Escape.
- **Contrast:** every piece of text measured on every screen passes 4.5:1 (the tightest is 4.71:1).
- **Headings:** one `h1` per screen and no skipped levels.
- **Links:** the Menu, the back links and the primary buttons all point to files that exist, in the order Quick Brief → Timeline → Who says what → Sources.
- **Save this story:** pressing it with the mouse, Enter or Space shows "✓ Saved on this device" and stores the choice in this browser. It is stored on the device only, and I did not test a browser that blocks storage.
- **Tokens:** the screens use only values from tokens.css. Two values have no token: the 768px breakpoint and a standard screen-reader-only rule.
- **Left out on purpose:** login, account, settings, profile, search, Ask GeoLens, FactCheck and a homepage feed. A word search of all four pages found none of them.

## Things to know

- The status badges (Confirmed, Disputed, Unverified) on the placeholder text only show how the labels look. None of them is a verdict.
- The "Open source" links go to `#` and are marked as samples on the page and for screen readers.
- The Accounts screen shows two disputed points, as FR-03 asks. The sketch for it shows one, and the screen repeats it.
- **Task 4 refinement:** after the design review in [critique.md](../task-4-critique/critique.md), I refined the Accounts screen. Both claims in a pair now share one status, a "What the labels mean" legend was added, each card shows who claims it and links its source number to that item on the Sources screen, and each point starts with a one-line "Where they disagree". Screenshot 03 below shows this refined version; the earlier version is [before-accounts.png](../task-4-critique/before-accounts.png).
- The fonts (Source Serif 4 and Inter) load from Google Fonts, so they need an internet connection. Without one the screens fall back to Georgia and the system font.

## Phone screenshots (375px wide)

| 1 Quick Brief | 2 Timeline |
|---|---|
| ![Quick Brief screen at 375px](01-quick-brief.png) | ![Timeline screen at 375px](02-timeline.png) |

| 3 Competing accounts | 4 Sources |
|---|---|
| ![Competing accounts screen at 375px](03-accounts.png) | ![Sources screen at 375px](04-sources.png) |

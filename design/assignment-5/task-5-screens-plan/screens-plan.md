# GeoLens — MVP Screen Plan

All four screens use the same story: the Russia–Ukraine war (the Phase 0 test story in [docs/PRD.md](../../../docs/PRD.md)). Each screen has one purpose and one primary action. Only Musts from the PRD (FR-01 to FR-07) are included.

## Screens

| # | Screen name | What the user must be able to do | Primary action (button text) | Which PRD Must it serves |
|---|---|---|---|---|
| 1 | Quick Brief | Understand in 30 seconds what is happening, see how sure we are of each point, and know the page has been reviewed by a person | **See how we got here** | FR-01 Quick Brief, FR-04 Verification status, FR-06 Mobile, FR-07 Content labelling |
| 2 | Timeline | Understand why it is happening: the background and the dated events that led to the war | **Compare what each side says** | FR-02 Historical background and timeline |
| 3 | Competing accounts | See what each side claims, who claims it, where they agree and disagree, and the status of each claim | **Check the sources** | FR-03 Competing accounts, FR-04 Verification status |
| 4 | Sources | Open the original evidence behind every numbered claim, then save the story | **Save this story** (the one primary button; each item also has an **Open source** link) | FR-05 Source references (Save reuses FR-12, already built) |

## Left out on purpose (not Musts in the PRD)

Login, account, settings, profile, search, Ask GeoLens, FactCheck and the homepage feed.

## Sketches

★ marks the single most important element on each screen.

| 1 Quick Brief | 2 Timeline | 3 Competing accounts | 4 Sources |
|---|---|---|---|
| ![Quick Brief wireframe](sketches/01-quick-brief.jpg) | ![Timeline wireframe](sketches/02-timeline.jpg) | ![Competing accounts wireframe](sketches/03-accounts.jpg) | ![Sources wireframe](sketches/04-sources.jpg) |

**Screen 1 — Quick Brief:** top bar (logo, menu) · eyebrow "Geopolitics · Analysis" · ★ headline · one-line summary · "Reviewed by the GeoLens editor · [date]" banner · Quick Brief box with 3–4 bullets, each with a source number and a status badge (✓ Confirmed / ⚠ Disputed / ? Unverified) · status legend · **See how we got here**.

**Screen 2 — Timeline:** top bar · "← Quick Brief" · heading "How we got here" · short background paragraph · ★ vertical timeline of 5 dated events, each with a source number · **Compare what each side says**.

**Screen 3 — Competing accounts:** top bar · "← Timeline" · heading "Who says what" · two disputed points (FR-03 needs at least 2), each with ★ "Ukraine says" and "Russia says" cards with the claim, a source number and a status badge · one "Where they agree" and one "Where they disagree" summary at the end · **Check the sources**. (The sketch shows one point; the screen repeats it for point 2.)

**Screen 4 — Sources:** top bar · "← Who says what" · heading "Sources" · ★ numbered list (publisher, title, date, **Open source** link) · "Last reviewed by the GeoLens editor on [date]" · **Save this story**, which shows "Saved on this device" when pressed.

## Check yourself

| Question | Answer |
|---|---|
| The single most important thing on each screen | 1: the headline and Quick Brief · 2: the timeline · 3: the two account cards · 4: the source list |
| Is the main button obvious? | Yes. Each screen has one full-width primary button. On screen 4 it is **Save this story**; "Open source" is a link on each item, not a button. |
| Did a login, settings or profile page sneak in? | No |

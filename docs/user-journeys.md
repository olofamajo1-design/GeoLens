# GeoLens — User Journeys

| | |
|---|---|
| **Version** | 1.0 — 29 November 2026 |
| **Based on** | Personas in [persona.md](persona.md); requirements in [PRD.md](PRD.md) |

## 1. Today: how P01 follows up a viral video (as-is)

| Stage | What happens | Feeling | Pain |
|---|---|---|---|
| Discover | Sees Russia–Ukraine bombardment videos on TikTok | Curious, alarmed | No context in the video |
| Leave | Opens Google | Determined | Has to leave the feed |
| Search | Types a query; gets many results | Overwhelmed | Which result is trustworthy? |
| Read | Opens several articles and videos | Tiring | Accounts conflict; history is scattered |
| Conclude | Forms a view, unsure if it's right | Uncertain | No clear evidence trail |

*Source: P01, Q7 ("i saw bombardment videos on tiktok… so i went on google"). Feelings are our interpretation.*

## 2. With GeoLens: the Quick Checker (P01) on a phone (to-be)

| Step | Reader action | GeoLens screen | Requirement | Moment of value |
|---|---|---|---|---|
| 1 | Taps a GeoLens link shared under the video | Story page loads fast | FR-06, NFR-01 | No app install, no search |
| 2 | Reads the Quick Brief | 3–5 sourced bullets | FR-01 | "I get it" in 30 seconds |
| 3 | Taps "Timeline" | Dated events from 1991 onwards | FR-02 | Understands *why* |
| 4 | Scrolls to "Competing accounts" | Ukraine vs Russia claims, with statuses | FR-03, FR-04 | Sees the disagreement openly |
| 5 | Taps source [3] | Original source opens in a new tab | FR-05 | Can check it themselves |
| 6 | Shares back to friends | Share sheet with a link preview | FR-21 (Phase 1) | Becomes the "context friend" |

## 3. With GeoLens: the Context Seeker (P02) on a laptop

| Step | Reader action | Screen | Requirement |
|---|---|---|---|
| 1 | Opens the **Geopolitics** section | Section page | FR-09 |
| 2 | Searches "Gaza" | Search results with filters | FR-10 |
| 3 | Reads Historical background, then Deep Dive | Story page | FR-02 |
| 4 | Compares Israeli, Palestinian and third-party accounts | Competing accounts | FR-03 |
| 5 | Checks which claims are Disputed or Unverified | Status chips and legend | FR-04 |
| 6 | Saves the story to read later | Bookmark (device) | FR-12 |

## 4. Editor journey (Phase 1–2)

| Step | Editor action | System | Requirement |
|---|---|---|---|
| 1 | Signs in with MFA | AAL2 session | NFR-04 |
| 2 | Opens a draft ready for approval | Exact version, claims, citations, media | FR-25 |
| 3 | Reviews the verification and AI editorial reports | Linked review results | FR-30 |
| 4 | Approves or sends back | Approval is bound to this exact version | §8 rule 1 |
| 5 | Releases | Rights check, then publish; audit entry written | NFR-09 |
| 6 | Later, corrects an error | New version, new approval, correction notice | FR-22 |

## 5. Edge cases

| Case | Expected behaviour |
|---|---|
| Story not found | 404 page with links to sections |
| A source link breaks after publication | Link-check flags it; the editor replaces it or marks it as archived |
| A source's licence is revoked | The story is hidden from the public until fixed (already enforced in the database) |
| Slow network | Text loads first; images lazy-load |
| Reader opens FactCheck or Ask now | "Planned" page explaining it is coming |

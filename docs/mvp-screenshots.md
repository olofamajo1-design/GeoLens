# GeoLens — MVP Screenshots and Evidence

| | |
|---|---|
| **Version** | 2.0 — 29 November 2026 |
| **Related** | [PRD.md](PRD.md), Sections 9 and 12 |
| **Rule** | Screenshots must come from the **running prototype**. A mockup must be labelled "MOCKUP". Unbuilt screens are marked NOT IMPLEMENTED. |

## 1. Screenshot list

Save files in `docs/screenshots/`. Run the app with `npm run dev` and open http://localhost:5173. Alternatively, run `npm run test:browser` with `GEOLENS_SCREENSHOTS` set to a folder, which captures desktop and mobile images automatically.

| # | File | Must show | Requirement | Can capture now? | Status |
|---|---|---|---|---|---|
| 1 | `01-homepage.png` | Homepage with coverage groups | FR-08 | ✅ Yes (synthetic stories) | TO CAPTURE |
| 2 | `02-quick-brief.png` | Story headline, summary, verification banner, Quick Brief | FR-01 | ✅ Yes on a synthetic story; ⏳ Russia–Ukraine after M1 | TO CAPTURE |
| 3 | `03-historical-timeline.png` | Background and dated timeline | FR-02 | ✅ Yes on a synthetic story | TO CAPTURE |
| 4 | `04-conflicting-accounts.png` | Competing accounts with statuses | FR-03, FR-04 | ❌ **NOT IMPLEMENTED** | Build in M1 |
| 5 | `05-evidence-sources.png` | Sources with publisher, date and working link | FR-05 | ⚠️ Partial: text-only sources today | Rebuild in M1 |
| 6 | `06-mobile-experience.png` | Story page on a 360–390 px viewport | FR-06 | ✅ Yes | TO CAPTURE |

Captions must say whether the content is **synthetic** or **real**.

## 2. Embedded screenshots

*Add images here once captured, for example:*
`![Quick Brief on a synthetic story](screenshots/02-quick-brief.png)`

**Current evidence:** none captured yet.

## 3. Kept separate

The five **design-inspiration** screenshots and the three product-name checks (Assignment 4, Task 5) belong in their own document. They are not evidence of a working MVP.

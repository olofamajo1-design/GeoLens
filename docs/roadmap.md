# GeoLens — Product Roadmap

| | |
|---|---|
| **Version** | 1.0 — 29 November 2026 |
| **Rule** | Each phase starts only when the previous phase passes its exit criteria. Dates after Phase 0 are estimates. |

## Now / Next / Later

| | **Now — Phase 0: Validation** (Dec 2026) | **Next — Phase 1: Reader beta** (Q1 2027) | **Later — Phase 2–3** (Q2 2027 onwards) |
|---|---|---|---|
| **Goal** | Prove the explainer helps | Prove readers return | Publish at scale; add interactive features |
| **Product** | Competing accounts · per-claim status · clickable sources · 1 real Russia–Ukraine story | 10–20 real stories · accounts and synced bookmarks · share previews · corrections log · editor approval screen · analytics | AI newsroom (8 agents) · live GDELT / World Bank ingestion · 5 stories/day · Ask GeoLens · FactCheck · maps · forecasts · subscriptions |
| **Research** | 5-reader comparison test · demand test · v2 interviews (10+) | Beta cohort feedback · business-model interviews | Pricing tests |
| **Engineering** | Story data model update | Supabase-backed reader · hosted deployment · monitoring | Provider integrations (OpenAI, Paystack, Resend, MapLibre) · live egress route |
| **Exit criteria** | ≥ 3 of the 4 reader targets met (see [PRD §11.1](PRD.md)) | 7-day return ≥ 25% | Cost ≤ $300/month; 0 safety incidents |

## Already done

| Milestone | What shipped |
|---|---|
| M1 Foundation | Reader preview (home, sections, search, article) with synthetic stories; Worker; contract schemas; CI |
| M2 Database security | Supabase schemas, row-level security, MFA-gated approval and release, audit log (local) |
| M3 Research | 5 interviews, problem, personas, competitors, value proposition |
| M4 Discovery pilot | Ingestion, deduplication, ranking and retention (local fixtures; live sources disabled) |

## Not planned

AI presenter videos · native mobile apps · trading or market data · entertainment and sport coverage.

# GeoLens — Risk Register

| | |
|---|---|
| **Version** | 1.0 — 29 November 2026 |
| **Scale** | Likelihood and Impact: 1 (low) to 3 (high). Score = L × I. |
| **Owner** | Founder, unless noted |

| ID | Risk | Category | L | I | Score | Mitigation | Status |
|---|---|---|:---:|:---:|:---:|---|---|
| R1 | Readers don't find the explainer better than Google / YouTube | Product | 2 | 3 | **6** | Phase 0 comparison test before more building | Open |
| R2 | Factual error in a published story | Editorial | 2 | 3 | **6** | Per-claim sources; second-reader check; human approval; corrections log | Open |
| R3 | GeoLens is seen as biased | Trust | 2 | 3 | **6** | Show all main accounts; include non-Western sources; status labels; never take sides | Open |
| R4 | AI drafts invent facts or citations | AI | 3 | 3 | **9** | Verification agent; every citation link-checked; no auto-publishing; human approval required | Mitigated by design (database gate) |
| R5 | Five-person sample gives misleading results | Research | 3 | 2 | **6** | Treat as directional; expand to 10+ readers | Open |
| R6 | Source terms forbid our use | Legal | 2 | 2 | 4 | Metadata only; verify terms before activation; licence registry with expiry | Open: GDELT / World Bank terms not yet read |
| R7 | Image or media rights infringed | Legal | 1 | 3 | 3 | Licence recorded per media version; rights revocation hides the story | Mitigated by design |
| R8 | Provider costs exceed budget | Financial | 2 | 2 | 4 | Hard ceilings: $50 dev / $300 launch; alerts | Mitigated (dev) |
| R9 | Reader data breach | Security | 1 | 3 | 3 | Row-level security; private storage; MFA for staff; minimum data (NDPA 2023) | Mitigated by design |
| R10 | Founder capacity: one person is both editor and builder | Operational | 3 | 2 | **6** | Small Phase 0 scope (1 story); recruit a second reviewer | Open |
| R11 | Conflict content is distressing | Safety | 2 | 2 | 4 | No graphic imagery; attributed, dated casualty figures | Open |
| R12 | Readers don't click through from social media | Growth | 2 | 2 | 4 | Fast, mobile, share previews; measure share-driven visits | Open |

**Top risks (score ≥ 6):** R4, R1, R2, R3, R5, R10. Review weekly during Phase 0.

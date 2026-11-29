# GeoLens AI — Product Requirements Document

*Beyond the headlines. Understand the world.*

## 0. Document control

| | |
|---|---|
| **Product** | GeoLens AI |
| **Version** | **2.0** |
| **Date** | 29 November 2026 |
| **Owner** | Founder (Product Lead and Human Editor-in-Chief) |
| **Status** | **Draft for review.** Phase 0 (validation) is approved to proceed. Phases 1–3 are proposed and depend on Phase 0 results. |
| **Reviewers** | Course tutor · *TO CONFIRM: any technical or editorial reviewer* |

**Version history**

| Version | Date | Change |
|---|---|---|
| 1.1 | — | "Master PRD" (full vision). Not in this repository: **TO CONFIRM** location; this document supersedes it for planning. |
| 1.4 | 24 Nov 2026 | Classroom validation PRD (Russia–Ukraine test only) |
| **2.0** | 29 Nov 2026 | Full rewrite. Covers the whole product in phases; adds user stories, acceptance criteria, non-functional requirements, build status, release plan and open questions. Aligns the target user across all docs. |

**Related documents**

| Area | Document |
|---|---|
| Strategy | [vision-strategy.md](vision-strategy.md) · [roadmap.md](roadmap.md) |
| Research | [problem.md](problem.md) · [interviews.md](interviews.md) · [research-findings.md](research-findings.md) · [persona.md](persona.md) · [competitors.md](competitors.md) · [value-proposition.md](value-proposition.md) |
| Validation | [validation-plan.md](validation-plan.md) · [mvp-screenshots.md](mvp-screenshots.md) |
| Experience | [user-journeys.md](user-journeys.md) |
| Measurement and risk | [metrics.md](metrics.md) · [risk-register.md](risk-register.md) |
| Engineering | [architecture/foundation.md](architecture/foundation.md) · [architecture/database-security.md](architecture/database-security.md) · [architecture/news-ingestion.md](architecture/news-ingestion.md) · [newsroom/contracts.md](newsroom/contracts.md) · [operations/development.md](operations/development.md) |
| Terms | [glossary.md](glossary.md) |

---

## 1. Executive summary

**GeoLens AI** is a news explainer for people who see international news on social media and want to understand it. Each story page brings together:

- a short summary;
- the history behind the event, with a dated timeline;
- the competing accounts of what happened;
- the source and verification status behind each claim.

Coverage is global, with a strong focus on Nigeria and Africa. In the long run, stories are drafted by a team of eight AI agents ("the newsroom") and **published only after a human editor approves them**.

**Why now.** In five interviews, every participant got news from social media and had met conflicting reports. Four of five raised trust or bias as a concern. Three of five left the feed to search Google or YouTube for background.

**What we are asking for.** Approval to run **Phase 0**: build one real Russia–Ukraine explainer and test it with five readers against their usual research method. We will decide whether to build the beta (Phase 1) based on the results.

---

## 2. Problem

> Nigerian adults who discover international news on social media struggle to **understand why major events are happening** and to **judge which of several conflicting accounts to trust**. Posts and short news items rarely carry the history behind an event or show where each claim comes from. Today they leave the post to search Google or YouTube, which costs effort and often leaves the trust question unresolved.

| Evidence (5 interviews, 21 Nov 2026) | Count |
|---|:---:|
| Gets news from social media | 5/5 |
| Saw conflicting or doubtful reports | 5/5 |
| Wanted background on an event | 4/5 (+1 partial) |
| Raised trust, bias or propaganda | 4/5 |
| Searched Google / YouTube to dig further | 3/5 |
| Says they usually understand the news (counter-evidence) | 1/5 |

**Not yet known:** how often this happens, how long it takes, and whether people would switch or pay. Full detail: [problem.md](problem.md).

---

## 3. Goals and non-goals

### 3.1 Product goals

| # | Goal | Measured by |
|---|---|---|
| G1 | Readers **understand** a major story better than with their usual method | Comprehension score (Phase 0) |
| G2 | Readers can **see who says what**, and on what evidence | % of claims with source and status; readers naming a source |
| G3 | Readers **come back** | Return rate within 7 days (Phase 1) |
| G4 | **No unapproved or unsourced** factual content is ever published | Editorial audit: 0 incidents |
| G5 | Run within budget | ≤ $50/month in development; ≤ $300/month at launch |

### 3.2 Non-goals

- **Not** a breaking-news wire. We go deeper and slower, not faster.
- **Not** an opinion outlet. We show competing views; we do not take sides.
- **Not** fully automated journalism. AI cannot publish on its own.
- **Not**, for now: entertainment or sport news, trading or market data, AI presenter videos, or a native mobile app.

---

## 4. Target users

**Primary segment:** Nigerian adults (18+) who find international news through social media and want deeper understanding. The segment is defined by behaviour, not job.

| Persona | Who | Core need | Design implication |
|---|---|---|---|
| **Context Seeker** (primary, P02) | Working adult, 35+, Abuja; news arrives via social-media algorithm | "Why is this happening?" plus fair, multi-sided reporting | Background and timeline first; show non-Western sources too |
| **Quick Checker** (secondary, P01) | University student; TikTok and Google | The story behind a viral video, fast | Quick Brief first; mobile-first; viral conflicts covered |
| **Interest-led Skimmer** (anti-persona, P05) | Already understands most news | Little need for background | Do not optimise for this user first |

Full personas: [persona.md](persona.md). Long-term the product aims for global readers; Nigeria is the beachhead.

---

## 5. Scope and phasing

| Phase | Name | Goal | Main scope | Exit criteria |
|---|---|---|---|---|
| **0** | **Validation** (now → Dec 2026) | Prove the integrated explainer helps | 1 real Russia–Ukraine explainer; the 3 Must features; 5-reader comparison test; demand test | Phase 0 targets met (Section 11.1) |
| **1** | **Reader beta** (Q1 2027, *proposed*) | Prove people come back | 10–20 real, human-approved explainers; accounts and synced bookmarks; sharing; analytics | 7-day return ≥ 25% among beta readers |
| **2** | **Newsroom launch** (Q2 2027, *proposed*) | Sustainable publishing | AI newsroom drafting with human approval; target **5 stories/day**; live ingestion (GDELT, World Bank) | Editorial quality and cost targets met |
| **3** | **Interactive features** (H2 2027, *proposed*) | Deeper engagement and revenue | Ask GeoLens, FactCheck, maps, forecasts, subscription (Paystack) | To be defined after Phase 2 |

Dates for Phases 1–3 are **planning estimates**, not commitments. See [roadmap.md](roadmap.md).

---

## 6. User stories

Priority: **M** = Must, **S** = Should, **C** = Could, **W** = Won't (this phase). Phase = the first phase in which the story is delivered.

| ID | As a… | I want to… | So that… | Pri | Phase |
|---|---|---|---|:---:|:---:|
| US-01 | reader arriving from a social post | see a short summary of the story first | I know in 30 seconds what happened | M | 0 |
| US-02 | Context Seeker | see the history and a dated timeline | I understand why it is happening | M | 0 |
| US-03 | reader | see each side's account next to the others | I can see where they agree and disagree | M | 0 |
| US-04 | reader | see the source and verification status of each key claim | I can decide what to trust | M | 0 |
| US-05 | reader | open the original source | I can check it myself | M | 0 |
| US-06 | Quick Checker on a phone | read comfortably on a small screen over mobile data | I can use it anywhere | M | 0 |
| US-07 | reader | browse by section (Nigeria, Africa, World, Geopolitics, History) | I find stories relevant to me | S | 0 *(built)* |
| US-08 | reader | search stories | I find a topic quickly | S | 0 *(built)* |
| US-09 | reader | save a story | I can come back to it | S | 0 *(built, device only)* |
| US-10 | reader | share a story link to WhatsApp, X or TikTok | my friends see the context too | S | 1 |
| US-11 | reader | see when a story was updated and what changed | I trust that corrections are honest | S | 1 |
| US-12 | reader | create an account and sync saved stories | my saves follow me across devices | S | 1 |
| US-13 | Human Editor-in-Chief | review and approve the exact version before release | nothing unapproved goes live | M | 1 |
| US-14 | Human Editor-in-Chief | see the AI newsroom's drafts, evidence and review notes | I can approve quickly and safely | M | 2 |
| US-15 | reader | ask a follow-up question about a story | I get answers specific to me | C | 3 |
| US-16 | reader | submit a claim or link to be checked | I can verify something I saw | C | 3 |
| US-17 | reader | see an AI presenter video | — | W | — |

---

## 7. Functional requirements

### 7.1 Phase 0 — Must have

| ID | Requirement | Acceptance criteria | Story |
|---|---|---|---|
| **FR-01 Quick Brief** | Each story opens with 2–5 bullet points summarising the event. | Shown above the fold on a 360 px wide screen. Each bullet ≤ 30 words. Every factual bullet links to at least one source (FR-05). | US-01 |
| **FR-02 Historical background and timeline** | A background section, plus a timeline of dated events leading to the story. | ≥ 5 dated entries for the Russia–Ukraine test story. Each entry has a date, label, one-line detail and ≥ 1 source. Entries are in date order. | US-02 |
| **FR-03 Competing accounts** | A section showing each party's account of a disputed point, side by side (stacked on mobile). | ≥ 2 disputed points for the test story. Each account names **who** claims it and links to their source. Shows "where they agree" and "where they disagree". No account is labelled true unless verified (FR-04). | US-03 |
| **FR-04 Verification status** | Each key claim carries one status: **Confirmed**, **Disputed**, **Unverified** or **Unknown**. | 100% of claims in the Quick Brief and competing-accounts sections carry a status. A legend explains each status. "Confirmed" requires ≥ 2 independent sources or 1 primary record. | US-04 |
| **FR-05 Source references** | A numbered list of sources, each with publisher, title, date and a working link. In-text claims cite them by number. | 100% of links open (checked before the test). Each source shows its publisher and publication date. Links open in a new tab. | US-05 |
| **FR-06 Mobile reading** | All story features work on small screens and slow connections. | Meets NFR-01 and NFR-02 on a mid-range Android phone. | US-06 |
| **FR-07 Content labelling** | Every page states clearly whether content is real or synthetic, and when it was last reviewed. | Synthetic stories keep the current "Synthetic preview" label. The real test story shows "Reviewed by [editor role] on [date]". | G4 |

### 7.2 Phase 0 — Already built (keep)

| ID | Requirement | Status |
|---|---|---|
| FR-08 | Homepage with coverage groups (Developing Stories, Editor's Picks, section rails) | Built |
| FR-09 | Section pages: Nigeria, Africa, World, Geopolitics, History | Built |
| FR-10 | Search across title, summary, location, section and type, with section and type filters | Built |
| FR-11 | Content types Reporting, Analysis and Forecast; forecasts show an uncertainty notice | Built |
| FR-12 | Save stories and choose a theme, stored on the device | Built |
| FR-13 | "Planned" placeholder pages for FactCheck, Ask GeoLens and Account | Built |
| FR-14 | `GET /health` reports runtime mode | Built |

### 7.3 Phase 1 — Reader beta

| ID | Requirement | Acceptance criteria |
|---|---|---|
| FR-20 | Real stories served from the database (Supabase) instead of fixtures | Only stories with a current human approval are visible to guests (enforced in the database, as in [database-security.md](architecture/database-security.md)). |
| FR-21 | Share buttons and link previews (title, summary, image) | Link preview renders correctly in WhatsApp and X. |
| FR-22 | Corrections and update log on each story | Every published change after release shows date and description. A replacement requires a correction notice. |
| FR-23 | Reader accounts (email magic link) with synced bookmarks | Sign-in works without a password; bookmarks sync across two devices. |
| FR-24 | Privacy-respecting analytics | Tracks the events in [metrics.md](metrics.md) with no personal data beyond what a consented account needs. |
| FR-25 | Editor approval screen | Editor with MFA sees the exact version, its claims, citations and media, and can approve or reject. Any edit invalidates the approval. |

### 7.4 Phase 2 — Newsroom

| ID | Requirement | Acceptance criteria |
|---|---|---|
| FR-30 | Eight-agent newsroom: Orchestrator, News Discovery, Historical Research, Verification, Geopolitical Analysis, Editorial Writing, Visual Intelligence, AI Editor-in-Chief | Each agent's input and output is validated against versioned schemas. Agents cannot publish. |
| FR-31 | Story discovery from licensed sources (GDELT, World Bank pilot) | Only sources with verified terms and an active licence. Metadata only. Records expire after ≤ 30 days unless licensed otherwise. |
| FR-32 | Candidate ranking | Five scored components with the approved 30/25/20/15/10 weights; Nigerian relevance prioritised; stories without a recognised origin stay in review. |
| FR-33 | Orchestration limits | ≤ 3 active tasks per story; ≤ 3 technical attempts; ≤ 2 automated revisions per stage; retries after 5 s and 30 s; timeouts 180 s (standard) and 300 s (research and visual). |
| FR-34 | Publishing target | Capacity for 5 fully researched stories per day, with rolling publication. |

### 7.5 Phase 3 — Interactive (Could)

| ID | Requirement | Note |
|---|---|---|
| FR-40 | Ask GeoLens: private follow-up questions about a story | Answers are private, cite sources, and are never published automatically. |
| FR-41 | FactCheck: submit text or a link to be checked | Private responses; uploads stored in private storage. |
| FR-42 | Maps (MapLibre + Stadia Maps) and forecasts | Forecasts always show assumptions and uncertainty. |
| FR-43 | Subscriptions (Paystack) and email (Resend) | Requires separate payment authorisation. |

---

## 8. Content and editorial requirements

These rules apply in **every** phase.

1. **Human approval.** No public story is released without authenticated human approval of the exact article and media versions. An edit after approval cancels it. *(Enforced in the database: [database-security.md](architecture/database-security.md).)*
2. **AI cannot publish.** AI agents can draft and review, but cannot authorise release ([newsroom/contracts.md](newsroom/contracts.md)).
3. **Attribution.** Every factual claim names its source. Disputed claims name **who** claims them.
4. **Balance.** Where there is a dispute, show at least the main parties' accounts. Include non-Western sources where they exist.
5. **Uncertainty.** Say what is unknown. Forecasts always show assumptions.
6. **Rights.** Use only content we are licensed or permitted to use. Media must carry a recorded licence.
7. **Corrections.** Keep a visible correction history; never silently edit.
8. **Sensitive content.** No graphic imagery. Casualty figures must always be attributed and dated.
9. **Test content.** The Phase 0 story is written and checked by the founder; AI may assist with drafting only.

---

## 9. Current build status (29 November 2026)

| Area | Status | Notes |
|---|---|---|
| Reader web app (home, sections, search, article) | ✅ Built | React Router on a Cloudflare Worker |
| Quick Brief, Deep Dive, background, timeline | ✅ Built | Six **fictional** stories; no Russia–Ukraine story yet |
| Source references | ⚠️ Partial | Plain text; **no links, publishers or dates** (FR-05 gap) |
| Verification status | ⚠️ Partial | One page-level "Synthetic preview" label; **no per-claim status** (FR-04 gap) |
| Competing accounts | ❌ Not built | FR-03 gap: needs a new section and data fields |
| Bookmarks and theme (device only) | ✅ Built | |
| FactCheck, Ask GeoLens, Account | 🔜 Placeholders | Phase 1/3 |
| Database security and approval model | ✅ Built (local) | Supabase migrations; tested locally only |
| Discovery pilot (GDELT, World Bank) | ✅ Built (local, fixtures) | Live sources **disabled**; terms not yet verified |
| Newsroom agent registry and schemas | ✅ Foundation | Agents not connected to any AI provider |
| Hosted deployment | ❌ Not done | Requires separate authorisation |

**Phase 0 build work required**

1. Extend the `Story` data model with `claims` (text, attributed to, status, source IDs), `accounts` (party, claim, source IDs) and structured `sources` (publisher, title, date, URL).
2. Add the competing-accounts section (FR-03) and per-claim status chips with a legend (FR-04).
3. Make the source list clickable, with publisher and date (FR-05).
4. Write and fact-check one real Russia–Ukraine explainer, clearly labelled as real (FR-07).
5. Capture the screenshots in [mvp-screenshots.md](mvp-screenshots.md).

---

## 10. Non-functional requirements

| ID | Area | Requirement |
|---|---|---|
| NFR-01 | **Performance** | Largest Contentful Paint ≤ 2.5 s, and story page ≤ 500 KB on first load, on a mid-range Android phone over 4G. |
| NFR-02 | **Mobile** | Fully usable from 360 px width; tap targets ≥ 44 px. |
| NFR-03 | **Accessibility** | WCAG 2.2 AA: alt text on all images, keyboard navigation, visible focus, colour contrast ≥ 4.5:1, status never shown by colour alone. |
| NFR-04 | **Security** | Database row-level security on all editorial tables; human approval and release require an MFA (AAL2) session; no credentials in client code, logs or commits. |
| NFR-05 | **Privacy** | Comply with the Nigeria Data Protection Act 2023. Collect the minimum personal data; keep Ask/FactCheck content private to its owner; research data anonymised (participant codes only). |
| NFR-06 | **Reliability** | 99.5% monthly availability for the reader (Phase 1+). `/health` endpoint monitored. |
| NFR-07 | **Cost** | Development ≤ $50/month (alerts at $35 and $45; new cycles stop at $50). Launch ≤ $300/month (alerts at $210, $250 and $270). |
| NFR-08 | **Data licensing** | Ingest only from sources with verified terms; store metadata only unless licensed; expire records per licence (≤ 30 days by default). |
| NFR-09 | **Auditability** | Every approval, release, withdrawal and correction is logged with actor and time; the log cannot be edited by application roles. |
| NFR-10 | **Quality** | `npm run check` (types, unit tests, build, smoke test) passes on every pull request; browser tests cover the reader journey. |

---

## 11. Success metrics

### 11.1 Phase 0 — validation targets

| Measure | Target | Why it matters |
|---|:---:|---|
| Readers completing both methods (GeoLens and their usual method) | **5** | Minimum for a useful comparison |
| Readers scoring higher on comprehension with GeoLens (same 3-question format each way) | **≥ 4/5** | Tests G1 |
| Readers who can name at least one source behind a claim after using GeoLens | **≥ 4/5** | Tests G2 |
| Readers who prefer GeoLens for clarity and usefulness | **≥ 4/5** | Signals real value |
| Readers who give contact details to try the beta (demand test) | **≥ 3/5** | First real commitment signal |
| Key claims with source and status | **100%** | Editorial standard |
| Time to finish (GeoLens vs usual method) | *Recorded, no target* | Secondary: reading better may take longer |

With five readers, results are **directional, not statistically significant**. Protocol: [validation-plan.md](validation-plan.md).

### 11.2 Product metrics (Phase 1+)

| Type | Metric | Initial target |
|---|---|---|
| **North Star** | Weekly readers who open the timeline, accounts or sources ("engaged readers") | Grow week on week |
| Activation | % of new visitors who scroll past the Quick Brief | ≥ 50% |
| Trust | % of story visits where a source link is clicked | ≥ 15% |
| Retention | 7-day return rate | ≥ 25% |
| Growth | Shares per published story | Baseline in beta |
| Quality | Corrections per 10 published stories | ≤ 1 |
| Safety | Unapproved or unsourced claims published | **0** |

Definitions: [metrics.md](metrics.md).

---

## 12. User experience

**Core journey (Phase 0):** social post → GeoLens link → Quick Brief → timeline → competing accounts → sources → save or share.

| Step | Reader does | System does | Success looks like |
|---|---|---|---|
| 1 | Taps a link or opens the test story | Loads the story fast on mobile | Story visible in < 3 s |
| 2 | Reads the Quick Brief | Shows 2–5 sourced bullets | Can say what happened |
| 3 | Opens the timeline | Shows dated background events | Can name a cause or earlier event |
| 4 | Reads the competing accounts | Shows who claims what, with status | Can say where sides agree and disagree |
| 5 | Opens a source | Opens the original in a new tab | Recognises the evidence, or a gap |
| 6 | Saves or shares | Stores the bookmark / opens the share sheet | Returns later or shares |

**Information architecture:** Home · Sections (Nigeria, Africa, World, Geopolitics, History) · Search · Story page · *(planned)* Ask GeoLens · FactCheck · Account.

**Story page order:** headline and summary → verification banner → Quick Brief → Deep Dive → historical background → timeline → competing accounts *(new)* → sources → related stories.

Detailed journeys: [user-journeys.md](user-journeys.md).

---

## 13. Technical overview and dependencies

| Layer | Choice | Status |
|---|---|---|
| Web app | React Router v8, server-rendered on Cloudflare Workers (Vite plugin) | Built |
| Database, auth, storage | Supabase (PostgreSQL with row-level security, Auth with email OTP and TOTP MFA, private Storage) | Built locally |
| Scheduling | Cloudflare Cron and Workflows (discovery every 15 min in fixture mode) | Built locally |
| Contracts | JSON Schema (Draft 2020-12), validators generated with Ajv at build time | Built |
| AI provider | OpenAI | **Not integrated** |
| Payments / email / maps | Paystack (sandbox), Resend, MapLibre + Stadia Maps | **Not integrated** |
| News sources | GDELT DOC API, World Bank Indicators | Pilot built; **live disabled** |

**External dependencies and blockers**

- Source terms for GDELT and World Bank must be read and verified before live use.
- A restricted network route that can verify the provider's IP and TLS certificate is needed for live ingestion.
- Hosted deployment, production credentials and paid usage need separate authorisation.

---

## 14. Risks

| Risk | Impact | Mitigation |
|---|:---:|---|
| Readers don't find the explainer better than Google | High | Phase 0 test before building more |
| Factual error or perceived bias damages trust | High | Human approval; per-claim sources and status; corrections log |
| AI drafts invent facts | High | Verification agent, human approval, no auto-publishing |
| Source licensing blocks content | Med | Metadata-only pilot; verified terms; licence registry |
| Costs exceed budget | Med | Hard ceilings ($50 dev / $300 launch) enforced in the database |
| Five-person sample misleads | Med | Treat as directional; expand to 10+ in Phase 1 |

Full register: [risk-register.md](risk-register.md).

---

## 15. Assumptions and open questions

**Assumptions**

- A1. Readers will tap through from social media to a web page (no app install needed).
- A2. One well-built explainer is enough to test the core value.
- A3. The founder can produce and verify one real explainer to editorial standard by the test date.

**Open questions**

| # | Question | Owner | Needed by |
|---|---|---|---|
| Q1 | Where is the Master PRD v1.1, and does anything in it conflict with this document? | Founder | Before Phase 1 |
| Q2 | Will the comparison test be run in person or remotely? How will timing be recorded? | Founder | Test date |
| Q3 | Which sources will the Russia–Ukraine story use (wire services, primary records, Ukrainian, Russian and African outlets)? | Founder | Before writing |
| Q4 | What is the business model: free with ads, subscription, or institutional (schools, NGOs)? | Founder | Before Phase 3 |
| Q5 | Which hosting and domain will the beta use? | Founder | Before Phase 1 |
| Q6 | Is a legal or data-protection review needed before collecting beta emails? | Founder | Before demand test |

---

## 16. Release plan

| Milestone | Deliverable | Target date | Status |
|---|---|---|---|
| M0 | Research docs and this PRD v2.0 | 29 Nov 2026 | ✅ |
| M1 | Phase 0 build: FR-03, FR-04, FR-05, FR-07 plus the Russia–Ukraine story | *TO CONFIRM* (proposed: 6 Dec 2026) | ⏳ |
| M2 | Screenshots captured; 5-reader comparison test run | *TO CONFIRM* (proposed: 13 Dec 2026) | ⏳ |
| M3 | Results written up; go / no-go for Phase 1 | *TO CONFIRM* (proposed: 20 Dec 2026) | ⏳ |
| M4 | Reader beta (Phase 1) | Q1 2027 (proposed) | — |

**Go / no-go rule for Phase 1:** proceed if at least **3 of the 4** Phase 0 reader targets in Section 11.1 are met and no editorial-safety incident occurred. Otherwise, revise the explainer format and re-test.

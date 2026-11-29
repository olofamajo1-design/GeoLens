# GeoLens — Metrics Framework

| | |
|---|---|
| **Version** | 1.0 — 29 November 2026 |
| **Applies from** | Phase 1 (reader beta). Phase 0 metrics are in [validation-plan.md](validation-plan.md). |

## 1. North Star Metric

**Weekly engaged readers:** unique readers in a week who open at least one of **timeline, competing accounts or a source link**.

*Why:* it measures the value GeoLens adds beyond a headline. Raw page views would reward clickbait.

## 2. Metric tree

| Level | Metric | Definition | Target (beta) |
|---|---|---|---|
| Acquisition | New visitors / week | Unique first-time visitors | Baseline |
| Acquisition | Share-driven visits | Visits from social referrers ÷ all visits | ≥ 40% |
| Activation | Depth rate | Visits that scroll past the Quick Brief ÷ story visits | ≥ 50% |
| Engagement | Context opens | Visits that open the timeline or competing accounts ÷ story visits | ≥ 30% |
| Trust | Source click rate | Visits with ≥ 1 source click ÷ story visits | ≥ 15% |
| Retention | 7-day return | Readers who return within 7 days ÷ new readers | ≥ 25% |
| Referral | Shares per story | Share-button uses ÷ published stories | Baseline |
| Quality | Correction rate | Corrections ÷ published stories | ≤ 10% |
| Safety | Unapproved or unsourced publications | Count | **0** (hard rule) |
| Cost | Monthly spend | Provider spend, month to date | ≤ $300 at launch |

## 3. Events to track

| Event | Properties |
|---|---|
| `story_view` | slug, section, type, referrer type |
| `brief_scrolled_past` | slug |
| `timeline_opened` | slug, entry count |
| `accounts_viewed` | slug |
| `source_clicked` | slug, source ID |
| `story_saved` / `story_shared` | slug, channel |

**Privacy:** no names, emails or precise location in analytics events. Readers are identified by anonymous IDs only (NFR-05).

## 4. Review rhythm

- **Weekly:** North Star, activation, safety.
- **Monthly:** retention, cost, correction rate.

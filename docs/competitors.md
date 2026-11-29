# GeoLens — Competitor Research

| | |
|---|---|
| **Document** | Competitive analysis (Assignment 3, Task 2) |
| **Version** | 2.0 — 29 November 2026 (v1.0: 22 November 2026) |
| **Market** | Readers in Nigeria using services available online in Nigeria |
| **Method** | Official product pages ([source register](#6-source-register)) plus the learner's own checks ([Section 5](#5-learner-verification-record)) |

## 1. The real competitor: "Google it"

Interviews showed that the alternative people actually use today is **leaving the social-media post to search Google or YouTube** (3/5), or relying on their own checking habits (2/5). See [research-findings.md](research-findings.md), I5. Any product has to beat this free, familiar habit, not just other news apps.

| Alternative | What people get | What it costs them |
|---|---|---|
| Google search + YouTube (status quo) | Unlimited free information | Time spent; jumping between tabs; deciding alone which source to trust |

## 2. Competitor table (five required)

| # | Product | Who it serves | Price | Proven strength | Opportunity for GeoLens *(a hypothesis, not a proven flaw)* | Learner checked? |
|---|---|---|---|---|---|---|
| 1 | [Ground News](https://ground.news/about) | People comparing how outlets cover the same story; international | Subscriptions offered [S3]; Nigeria pricing **UNVERIFIED** | Compares coverage across outlets, with bias, factuality and ownership ratings [S1–S3] | GeoLens could add a **historical timeline and claim-level evidence** to source comparison. Ground News also offers context, so the difference is **unproven**. | **Partly** — opened, no specific finding recorded |
| 2 | [Perplexity](https://www.perplexity.ai/hub) | People researching questions with AI | Free core plus paid plans [S4–S5]; local pricing **UNVERIFIED** | AI answers and deeper research with source citations [S4] | GeoLens offers a **ready-made, editor-reviewed explainer per news event**, instead of an answer the user must prompt for. Whether that is better is **UNTESTED**. | No |
| 3 | [Google News](https://news.google.com/) | Readers discovering reporting from many publishers | Free to use; some publisher content is paywalled | Full Coverage brings together sources, perspectives and context [S6] | GeoLens offers a **guided narrative** connecting history, causes and evidence. Not yet proven unique. | **Yes** — confirmed Full Coverage shows multiple sources and perspectives (date not recorded) |
| 4 | [DUBAWA](https://dubawa.org/) | Readers and journalists checking public claims in Africa | Public fact-checks free; other services **UNVERIFIED** | Publishes fact-checks and explains its checking process; has in-depth content [S7] | GeoLens connects a claim's check to the **wider story and its timeline**. DUBAWA already has explainers, so a gap is **NOT ESTABLISHED**. | No |
| 5 | [Channels Television](https://www.channelstv.com/) | Nigerian TV and online news audiences | Public news free online | Reporting **and** analysis, e.g. *Politics Today*, *Sunrise Daily* [S8–S10] | GeoLens offers **self-paced, interactive** exploration of background and sources, rather than scheduled programmes. Absence of this at Channels is **not proved**. | **Yes** — checked programme pages (date not recorded) |

**Also worth watching (not one of the five required):** general AI chat assistants such as ChatGPT, which many readers may already use to ask "why is this happening?". Not yet researched; to be added with official sources if it comes up in v2 interviews.

## 3. Feature comparison

✔ = confirmed by an official source · ? = not checked (do **not** read as "missing") · Manual = the user does it themselves · Planned = GeoLens roadmap

| Capability | Google + YouTube | Ground News | Perplexity | Google News | DUBAWA | Channels TV | **GeoLens** |
|---|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| Multiple outlets on one story | Manual | ✔ | ? | ✔ | ? | ? | Planned |
| Source bias or reliability info | Manual | ✔ | ? | ? | ? | ? | Planned |
| Citations for claims | Manual | ? | ✔ | ? | ✔ | ? | **Built (text, not links)** |
| Historical background / timeline | Manual | ? | ? | ✔ (context) | ✔ (in-depth) | ✔ (analysis) | **Built** |
| Claim-by-claim verification status | Manual | ? | ? | ? | ✔ | ? | Planned |
| Nigerian / African focus | — | ? | ? | ? | ✔ | ✔ | **Built (sections)** |
| Human editorial review | — | ? | ? | ? | ✔ | ? | Planned (approval gate in database) |

*"Built" refers to what the current prototype shows, using fictional stories. See [PRD.md](PRD.md), Section 9.*

## 4. Reflections

### 4.1 What did AI get wrong, and how did I catch it?

> My first competitor description treated Channels Television as only a breaking-news broadcaster. When I checked its official programme pages, I found it also offers analysis through programmes such as *Politics Today* and *Sunrise Daily* [S8–S10]. The AI description was incomplete, so I corrected it.

### 4.2 Where is the gap?

> Each competitor does one part well: Ground News and Google News compare outlets, Perplexity answers questions with citations, and DUBAWA checks claims. Our interviewees still stitch these pieces together themselves. GeoLens aims to put **background, competing accounts and evidence for each claim on one page per story**, with a Nigerian and African point of view.

This is a **hypothesis**. The comparison test in [validation-plan.md](validation-plan.md) is how we find out whether it is a real advantage.

### 4.3 Positioning

| | Lots of context and history | Little context |
|---|---|---|
| **Claim-level evidence** | **GeoLens (target)** | DUBAWA |
| **Outlet-level comparison** | Ground News (partly) | Google News |
| **Ask-your-own-question** | Perplexity | Google search |

## 5. Learner verification record

The tutor requires **at least three** rows verified personally. **Currently: 2 complete, 1 partial.**

| Platform | What the learner reported | Status | Still needed |
|---|---|---|---|
| Channels Television | Confirmed analysis programmes | ✔ Verified | Visit date |
| Google News | Confirmed Full Coverage shows several sources and perspectives | ✔ Verified | Visit date |
| Ground News | Opened, but no specific feature written down | ◐ Partial | **Open [ground.news](https://ground.news/about), write down one feature you saw, and the date** |
| Perplexity | — | Not checked | Optional |
| DUBAWA | — | Not checked | Optional |

## 6. Source register

- **[S1]** Ground News — About: https://ground.news/about
- **[S2]** Ground News — Rating system: https://ground.news/rating-system
- **[S3]** Ground News — Subscriptions: https://ground.news/subscribe
- **[S4]** Perplexity — Product overview: https://www.perplexity.ai/hub
- **[S5]** Perplexity — Plan comparison: https://www.perplexity.ai/help-center/en/articles/11187416-which-perplexity-subscription-plan-is-right-for-you
- **[S6]** Google News Help — Full Coverage: https://support.google.com/googlenews/answer/9005601?co=GENIE.Platform%3DDesktop&hl=en
- **[S7]** DUBAWA — Official site: https://dubawa.org/
- **[S8]** Channels Television — About: https://www.channelstv.com/aboutus/
- **[S9]** Channels Television — Politics Today: https://www.channelstv.com/programmes/politics-today/
- **[S10]** Channels Television — Programmes: https://www.channelstv.com/programs/

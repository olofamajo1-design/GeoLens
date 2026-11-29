# GeoLens — Validation Plan (Phase 0)

| | |
|---|---|
| **Document** | Validation scorecard, comparison test and demand test (Assignment 4) |
| **Version** | 1.0 — 29 November 2026 |
| **Riskiest assumption** | One integrated explainer helps readers understand a major conflict **better** than their usual scattered research. |
| **Status** | Planned. **No test has been run yet.** All results are TO CONFIRM. |

## 1. Validation scorecard

Each assumption has a test, a pass line, and a result. Fill in the result column only with real data.

| # | Assumption | Evidence so far | Test | Pass if… | Result |
|---|---|---|---|---|---|
| V1 | The problem is real | 5/5 saw conflicting reports; 4/5 wanted background ([interviews](interviews.md)) | Interviews | ≥ 3/5 describe a real past incident | ✅ **Passed** (5/5) |
| V2 | It happens often | None | v2 interviews, Q9 | Median ≥ 2 look-ups a month | TO CONFIRM |
| V3 | GeoLens improves understanding | None | Comparison test (Section 2) | ≥ 4/5 score higher with GeoLens | TO CONFIRM |
| V4 | Readers notice and use sources | None | Comparison test | ≥ 4/5 name a source after using GeoLens | TO CONFIRM |
| V5 | Readers prefer it | None | Comparison test | ≥ 4/5 prefer GeoLens | TO CONFIRM |
| V6 | Readers want more | None | Demand test (Section 3) | ≥ 3/5 give contact details for the beta | TO CONFIRM |
| V7 | We can produce accurate content | None | Editorial check | 100% of key claims sourced; 0 errors found by a second reader | TO CONFIRM |

## 2. Comparison test

**Topic:** Russia–Ukraine war. Named by 3 of 5 interviewees and well documented.

**Participants:** 5 adults from the target segment. Re-contact P01–P05 first; replace anyone unavailable. Record who was contacted, who replied and who took part. Do not count invitations as participants.

**Two tasks of equal difficulty**

| Task | Question for the reader |
|---|---|
| **Task A** | "Why did Russia launch a full-scale invasion of Ukraine in February 2022, and what happened before it?" |
| **Task B** | "What do Russia and Ukraine each claim about the cause of the war, and where do their accounts differ?" |

**Method (about 30 minutes per reader)**

1. Consent: explain the test, get permission, assign a code.
2. **Method 1:** the reader answers one task using their usual tools (Google, YouTube, etc.), up to 10 minutes. Record the time.
3. Three comprehension questions on that task (scoring in Section 2.1).
4. **Method 2:** the reader answers the other task using the GeoLens story, up to 10 minutes. Record the time.
5. Three comprehension questions on that task.
6. Short survey (Section 2.2), then the demand test (Section 3).

**Fairness controls**

- Alternate the order. Readers 1, 3 and 5 use GeoLens first; readers 2 and 4 use their usual method first.
- Alternate tasks, so each method is used for Task A and Task B at least twice.
- Use the same question format and scoring for both methods.
- The interviewer does not help or hint during either task.
- **Known limitation:** the single GeoLens story covers both tasks. A reader who uses GeoLens first may already have seen material for the second task. Note this when reading the results.

### 2.1 Comprehension scoring (0–6 per method)

| Question type | 0 | 1 | 2 |
|---|---|---|---|
| Q1 — What happened? | Wrong / no answer | Partly right | Correct, with a key detail |
| Q2 — Why? (cause or background) | None | One cause | Two or more linked causes |
| Q3 — Who claims what? | None | One side's view | Both sides, and where they differ |

Write the answer key **before** the test, from the sources in the GeoLens story.

### 2.2 Survey after the test

1. Which method helped you understand the story better? (Usual / GeoLens / Same)
2. Name one source that supported a claim you read on GeoLens.
3. Was anything on GeoLens confusing or untrustworthy? (open answer)
4. How likely are you to use GeoLens next time you see a confusing news story? (1–5)

### 2.3 Results table

| Reader | Order | Usual: score / mins | GeoLens: score / mins | Higher with GeoLens? | Named a source? | Prefers | Likelihood (1–5) |
|---|---|---|---|:---:|:---:|---|:---:|
| R1 | GeoLens first | TO CONFIRM | TO CONFIRM | | | | |
| R2 | Usual first | | | | | | |
| R3 | GeoLens first | | | | | | |
| R4 | Usual first | | | | | | |
| R5 | GeoLens first | | | | | | |
| **Total** | | | | **_/5** | **_/5** | **_/5 GeoLens** | |

## 3. Demand test

Plans and promises are weak evidence. An **action** is stronger.

| Level | Signal | How it is collected | Target |
|---|---|---|---|
| 1 (weak) | Says "I'd use it" | Survey Q4 ≥ 4 | — |
| 2 | Gives contact details for the beta | "Can we message you when the beta opens?" (record yes/no and channel) | **≥ 3/5** |
| 3 | Shares the story with someone | "Would you send this to someone?" Count actual shares made | ≥ 1 |
| 4 (strong) | Comes back unprompted within 7 days | Visit log or a follow-up message | ≥ 1 |

**Also track (honestly):** the number of people contacted, replies, people who agreed, and people who actually took part.

## 4. After the test

1. Fill in the results tables with real data only.
2. Update the scorecard (Section 1).
3. Apply the go / no-go rule in [PRD.md](PRD.md), Section 16.
4. Add what you learned to [research-findings.md](research-findings.md).

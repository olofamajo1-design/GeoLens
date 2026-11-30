# GeoLens — Week 4 Setup

## Setup
| Step | Done? (Yes / No) | Proof or note |
|---|---|---|
| Install Node.js 24 (the LTS line this repo pins) and run `node --version` | Yes | Screenshot to add (node-version.png). The repo's `.node-version` pins Node 24 (24.22.1) and `package.json` requires `>=24.22.1 <25`. Node 26 is now the newest LTS line, but it would not meet that requirement. On this computer, Node v24.22.3 was installed in this project session from the nodejs.org zip (checksum checked) and added to the user PATH. |
| Create a free Vercel account (hosting) | Yes | Screenshot to add (vercel-dashboard.png). Note: the app is currently set up for Cloudflare Workers (`wrangler.jsonc`, PRD section 13), and there is no Vercel configuration in the repo. PRD section 9 says hosted deployment is "Not done" and "Requires separate authorisation", so the Vercel account is not used for hosting yet. |
| Create a free Supabase account (database, accounts, file storage) | Yes | Screenshot to add (supabase-dashboard.png). The repo already has Supabase migrations, tested locally only (PRD section 9). |
| Create a free Paystack account and find test mode | No, skipped | GeoLens does not charge readers in Phases 0–2. Subscriptions are a Phase 3 "Could" in the PRD (FR-43, section 7.5), and they require separate payment authorisation, so payments are not needed for the Week 4 build. |

## The three Musts I will build first in Week 4
| # | Must feature | First small step to build it in Week 4 |
|---|---|---|
| 1 | FR-03 Competing accounts | Add an optional `accounts` list to the `Story` type in `src/reader/catalogue.server.ts`, where each entry has the party, its claim and the numbers of its sources (their position in the sources list), and give one sample story an accounts section so it shows on the page. |
| 2 | FR-04 Verification status | Add a `claims` list to the `Story` type, where each claim has its text, a status (Confirmed, Disputed, Unverified or Unknown) and its source numbers, then show each status as a badge with a word and an icon, copying the badge style from `design/components.css` into the app's own stylesheet, `app/styles.css`. |
| 3 | FR-05 Source references | Change `sources` in the `Story` type from a list of plain strings to a list with publisher, title, date and URL for each source, then show them as links on the article page and make each source number in the text link to its source. |

**Why this order:** these are the three Musts that PRD section 9 marks as gaps in the current app (competing accounts are not built, and verification status and source references are only partly built), and the Accounts screen I built in Task 3 needs all three. The real Russia–Ukraine story and its FR-07 labelling still come after them.

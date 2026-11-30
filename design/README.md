# GeoLens — Design Work Index

Design work for Assignments 5 and 6, one folder per task. Shared files live at the root of `design/`: [tokens.css](tokens.css) (design tokens) and [contrast-check.mjs](contrast-check.mjs) (run `node design/contrast-check.mjs` for the app, or add `design/tokens.css` for the tokens), [components.html](components.html) and [components.css](components.css) (the style guide and its component styles), plus [screens/](screens/) (the four MVP screens with `screens.css` and `screens.js`). App code stays in `app/`; any app change is described in the matching task's `.md` file.

| Assignment | Task | What it is | File(s) | Status |
|---|---|---|---|---|
| 5 | 1 | Design inspiration critique of two competitor screens | [inspiration.md](assignment-5/task-1-inspiration/inspiration.md), [ground-news-story-page.jpg](assignment-5/task-1-inspiration/ground-news-story-page.jpg), [ground-news-mobile.jpg](assignment-5/task-1-inspiration/ground-news-mobile.jpg) | Done |
| 5 | 2 | Five design fundamentals applied to the reader styles | [five-moves.md](assignment-5/task-2-five-moves/five-moves.md), [before-article.png](assignment-5/task-2-five-moves/before-article.png), [after-article.png](assignment-5/task-2-five-moves/after-article.png); app change: [app/styles.css](../app/styles.css) (spacing and tap-size tokens, neutral breaking banner, one article column); tool: [contrast-check.mjs](contrast-check.mjs) | Done |
| 5 | 3 | Brand sheet: personality, voice, name, logo | [brand.md](assignment-5/task-3-brand/brand.md), [logo.svg](assignment-5/task-3-brand/logo.svg) | Partly done (spelling check to add; domain and handle checks pending the final name) |
| 5 | 4 | Colour, type and spacing tokens with contrast tests | [colour-type.md](assignment-5/task-4-colour-type/colour-type.md), [tokens.css](tokens.css), [contrast-check.mjs](contrast-check.mjs) | Done |
| 5 | 5 | MVP screen plan and sketches | [screens-plan.md](assignment-5/task-5-screens-plan/screens-plan.md), [sketches/](assignment-5/task-5-screens-plan/sketches/) | Done |
| 5 | 6 | Assignment 5 quick check | [quick-check.md](assignment-5/task-6-quick-check/quick-check.md) | Done (commit screenshot to add after the push) |
| 6 | 1 | Design system style guide | [design-system.md](assignment-6/task-1-design-system/design-system.md), [style-guide.png](assignment-6/task-1-design-system/style-guide.png); shared: [components.html](components.html), [components.css](components.css) | Done |
| 6 | 2 | Accessibility review with Lighthouse before/after | [accessibility.md](assignment-6/task-2-accessibility/accessibility.md); fixes in [components.html](components.html) and [components.css](components.css) | Partly done (Lighthouse after score and screenshot to add) |
| 6 | 3 | Screens table and phone screenshots | [screens.md](assignment-6/task-3-screens/screens.md), four phone screenshots ([01](assignment-6/task-3-screens/01-quick-brief.png), [02](assignment-6/task-3-screens/02-timeline.png), [03](assignment-6/task-3-screens/03-accounts.png), [04](assignment-6/task-3-screens/04-sources.png)); screens: [quick-brief.html](screens/quick-brief.html), [timeline.html](screens/timeline.html), [accounts.html](screens/accounts.html), [sources.html](screens/sources.html) | Done |
| 6 | 4 | Design critique | [critique.md](assignment-6/task-4-critique/critique.md), [before-accounts.png](assignment-6/task-4-critique/before-accounts.png), [after-accounts.png](assignment-6/task-4-critique/after-accounts.png); changes in [accounts.html](screens/accounts.html), [sources.html](screens/sources.html) and [screens.css](screens/screens.css) | Done |
| 6 | 5 | Week 4 setup | [week4-setup.md](assignment-6/task-5-week4-setup/week4-setup.md) | Partly done (3 setup screenshots to add) |
| 6 | 6 | Reflection | [reflection.md](assignment-6/task-6-reflection/reflection.md) | Done (commit screenshot to add after the push) |

## Still to add before submitting

- [brand.md](assignment-5/task-3-brand/brand.md): ask a friend to spell "GeoLens" and record what they wrote. The domain and social handle checks are marked pending until the final name is chosen (see "Name decision" in the same file).
- [accessibility.md](assignment-6/task-2-accessibility/accessibility.md): the Lighthouse score and issues after the fixes, and the `lighthouse-after.png` screenshot.
- [week4-setup.md](assignment-6/task-5-week4-setup/week4-setup.md): add `node-version.png`, `vercel-dashboard.png` and `supabase-dashboard.png` to the Task 5 folder.
- [quick-check.md](assignment-5/task-6-quick-check/quick-check.md) and [reflection.md](assignment-6/task-6-reflection/reflection.md): add `commit-history.png` to the Assignment 5 Task 6 and Assignment 6 Task 6 folders after the push.

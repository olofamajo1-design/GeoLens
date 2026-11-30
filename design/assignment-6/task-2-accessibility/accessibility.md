# GeoLens — Accessibility Audit
Page audited: design/components.html

## Checks
| Check | Pass? | What I found or fixed |
|---|---|---|
| Text contrast (4.5 to 1 normal, 3 to 1 large) | ✅ Pass | `node design/contrast-check.mjs design/tokens.css`: all 18 pairs pass in light and dark. I also measured the rendered contrast of all 137 text elements on the page in both themes: none is below its minimum. Tightest: "Synthetic preview" (info alert title on its tint) at 4.71:1 in light, and "We couldn't load this story." at 6.60:1 in dark. The disabled button's text is 4.56:1 (5.68:1 in dark), and disabled controls are exempt anyway. No colour needed changing. |
| Every input has a visible label (not only placeholder text) | ✅ Pass | Both "Search stories" inputs have a visible `<label for>` and no placeholder text. The hint line and the error message are linked with `aria-describedby`, and the error input has `aria-invalid="true"`. Nothing to fix. |
| Keyboard: reachable, with a visible focus outline | ✅ Pass | My Tab test (Playwright in Edge): 13 stops at 375px and 17 at 1280px, in reading order (skip link, theme toggle, links, buttons, inputs, card link, navigation, footer links). Every stop shows the focus ring. The skip link is the first stop, and Enter moves focus to `main`. Enter and Space both switch the theme and open and close the menu; Escape closes the menu and returns focus to the Menu button. One thing looked wrong at first: at 1280px the second input sat a few pixels higher than the first. It was not a tab-order problem (they are side by side, in the right order), but the left field was being stretched, which opened an uneven gap above its input. Fixed with `align-content: start`. |
| Real button and link elements, headings in order | ✅ Pass | Zero elements use `onclick` or `role="button"` / `role="link"`; everything clickable is a real `<button>` or `<a>`. Headings run h1, h2 × 6, h3, h2 × 3 with no skipped level. Two fixes: the navigation wordmark link was read by screen readers as "Geo Lens" (now "GeoLens"), and five lists I had stripped of bullets with CSS would lose their list meaning in Safari with VoiceOver (now `role="list"`). |
| Errors explained in words, not only a red border | ✅ Pass | The input error says "⚠ Please type at least 2 letters." in words, with an icon, on a red border, and the alert says "We couldn't load this story. Please try again." with an icon and a bold title. The page had no live regions, so a screen reader would not have announced either message when it appeared. Fixed: `aria-live="polite"` on the input error message and `role="alert"` on the error alert. |

My keyboard and contrast checks were run by script in Edge. I have not tested with a screen reader such as NVDA or VoiceOver.

## Lighthouse accessibility score
| | Before | After | Issues it reported (after the fixes) |
|---|---|---|---|
| Score (Lighthouse in Edge DevTools, mobile) | Not run before the fixes | _(add score)_ | _(add the issues, or "none reported")_ |

Note on "Before": I did not run Lighthouse before making the fixes, and the page was not committed beforehand, so there is no before score. The "What I fixed" list below shows the problems I found and fixed with my own checks.

Screenshot: lighthouse-after.png (in this folder)

## What I fixed
1. `components.html`: added `role="list"` to the five lists whose bullets I hide with CSS (colour swatches, type scale, spacing scale, badges, navigation links), so they are still announced as lists in Safari with VoiceOver.
2. `components.html`: added `aria-label="GeoLens"` to the navigation wordmark link, which a screen reader read as "Geo Lens".
3. `components.html`: added `aria-live="polite"` to the input's error message so it is announced when it appears.
4. `components.html`: added `role="alert"` to the error alert so it is announced when it appears. On this static page nothing is announced at load; the roles matter when a real screen inserts the message after something goes wrong.
5. `components.css`: added `align-content: start` to `.field` so a field next to one with an error message is not stretched, which left an uneven gap above its input.

`tokens.css` did not need to change.

# UI refinement loop log

Seven hourly UI-only passes (no logic, API, store or route changes), ending with the v0.3.0 release. Each run is verified at 390px and 1440px in dark and light with `scripts/qa/loop-shots.mjs`, and gated by typecheck, lint, unit tests, build and CI.

Screens rotation: Landing, Welcome/onboarding, Home, Discover, Search, Title, Reader, Library, History, Profile/Awards, About, 404, and shared components (Shell nav, TitleCard, Cover, Row, Hero, States, Toast, Segmented, Badge, SignIn).

## Run 1 (2026-12-19) - shared buttons, Welcome, 404, About

- Buttons and onboarding chips now meet the 44px touch target everywhere (were 42px).
- Empty and error states: actions sit in one wrapping row (`.state-actions`), balanced headings, softer body line height, and full-page states sit lower on tall screens instead of hugging the top.
- 404: adds a secondary "Search titles" action next to "Go home".
- Welcome step: mascot no longer touches the phone edge, fine print is centred and smaller, and on desktop the welcome block is centred in the viewport.
- About: larger lede, section dividers, 1.65 line height, 44px install link, and the duplicate logo is hidden on desktop where the sidebar already shows it.
- Added `scripts/qa/loop-shots.mjs` for the loop's before/after captures.
- Repo note: the loop runs on the fork `auratitan616/dawghwa`, which was fast-forwarded to `titan717/dawghwa` main first (it was 12 commits behind). That main is already at 0.3.0, so the loop's final release is v0.4.0.

## Run 2 (2026-12-19) - Home, hero, cards, rows and nav chrome

- Cover cards: grid titles clamp at two lines. The old one-line clamp inside a two-line box showed an ellipsis with a stray second line under it ("The Eminence i… / Shadow"). Titles are a touch bolder, the green reason line uses the small label size, and hover and keyboard focus highlight the title.
- Home: more room between the weekly quest strip and the first shelf; quest tiles get hover, press and focus feedback.
- Hero: dot buttons have larger hit areas (28px) with hover and focus states, without moving the visible dots.
- Bottom nav: labels use the 11px floor of the type scale (were 10px) and the active tab is bold; focus rings sit inside each tab.
- QA script: `SKIP=1` skips onboarding and `WAIT` sets the settle time; run the preview with `DAWGHWA_API_DEV=https://dawghwaapi.vercel.app` for live shelves.

## Run 3 (2026-12-19) - Discover, Search, chips and segmented controls

- Filter chips and segmented buttons: unchanged 34px pills with a mouse; on touch screens they are 40px with an invisible halo, so each hit area is 44px (measured 40px rendered on a 390px touch viewport). Wrapped chip rows get an 8px row gap, and focus rings sit clear of the pill.
- Search: the focused field gets a soft action-colour glow, and long "Titles matching" headings wrap instead of overflowing.
- Browse Categories tiles: two-line labels such as "Recently updated" no longer run into the cover stack on phones (taller tile, smaller stack); tiles show a pressed state and a clear focus ring.
- Covers show a soft two-tone wash while the art loads instead of a flat grey slab (Search, Discover and every shelf).

## Run 4 (2026-12-19) - Title page

- Fixed a stray "0" under the credits: the stats line was guarded with `a || b || c && …`, so a zero chapter number rendered as text. It now renders nothing when there are no stats.
- Reactions (Like, Not for me, Favourite, Share): an even 2 x 2 grid of 44px buttons under the main action, instead of three buttons with "Share" alone on a second row; four across on tablets. Pressed reactions show the action colour.
- Title wraps are balanced, the credit line has more line height, stats use tabular numbers, and tabs show a focus ring inside the sticky bar.
- Comments live in the reader's top bar, so they are covered in run 5.

## Run 5 — Reader and comments

- Chapter list: long episode titles wrap to two lines instead of being cut off; rows have hover, press and inset focus states.
- Comments: emoji buttons reach 44px and give press feedback; tabs and actions have hover and focus states; the comment field gets an accent focus ring; the empty-state text is balanced.
- Top bar: pressed icons (bookmark) use the action colour.
- All new transitions are turned off under prefers-reduced-motion. Gates: typecheck, lint, 226 tests and the build all pass.

## Run 6 — Library, History, Profile, Achievements, Badge, SignIn, Toast

- My Series shelf tabs: hover and inset focus states; on phones the strip fades at the right edge so the clipped last tab reads as scrollable.
- Library rows and "continue" buttons: hover, press and focus feedback.
- Empty states (library, history and others): 40ch measure, 1.5 line height, balanced lines.
- Genre passport stamps: press feedback and focus ring; badge names and hints wrap in balanced lines.
- Sign in: profile rows show keyboard focus and press feedback.
- Toast: action button is now 44px, long messages wrap instead of overflowing, hover/focus states.
- New transitions are disabled under prefers-reduced-motion. Gates: typecheck, lint, 226 tests and the build pass.

## Run 7 — Landing and cross-screen sweep

- Landing: text links and text buttons (Install app, About, Auto-scroll, footer links) keep their look but get a 44px tap area; their underline now also appears on keyboard focus; section headings wrap in balanced lines and body copy avoids orphans.
- Cross-screen sweep: page and section headings wrap in balanced lines, muted copy avoids orphans, and focused links get a consistent underline offset.
- Reduced motion respected. Gates: typecheck, lint, 226 tests and the build pass. This run closes the loop; the v0.4.0 release follows.

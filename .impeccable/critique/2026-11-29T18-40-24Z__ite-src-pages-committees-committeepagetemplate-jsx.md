---
target: the Health Committee page
total_score: 23
max_score: 32
na_heuristics: 7,10
p0_count: 0
p1_count: 3
target_identity: "file:C:\\Users\\goldw\\Desktop\\freelance\\liberia-medical-students-association\\lmsa-website\\src\\pages\\committees\\CommitteePageTemplate.jsx"
target_fingerprint: "sha256:26a8e3a1b78b3e92fc72c45650708af68e37f5786ced2e4f0a242b7c9581aeb7"
target_path: "C:\\Users\\goldw\\Desktop\\freelance\\liberia-medical-students-association\\lmsa-website\\src\\pages\\committees\\CommitteePageTemplate.jsx"
timestamp: 2026-11-29T18-40-24Z
slug: ite-src-pages-committees-committeepagetemplate-jsx
---
⚠️ DEGRADED: single-context (no sub-agent tool exposed in this session)

Target: the Health Committee page — `/leadership/committees/health`, `/team`, `/about`, all rendered by `lmsa-website/src/pages/committees/CommitteePageTemplate.jsx` (`COMMITTEE_PROFILES.health`, `layout: 'pages'`). Assessed at 1440 and 390 with the public endpoints mocked (committee, roster, notices, documents, achievements, programmes, events, news), plus the real offline state.
Mode: **Persuade** — a student reads the committee's record, believes it or doesn't, then reports a fault or writes to it.

## Design Health Score

| # | Heuristic | Score | Key Issue |
|---|---|---|---|
| 1 | Visibility of System Status | 3 | The tab strip marks the current view and the glance cards count what exists; but the recruitment note in the hero gives no date, no link, and no way to learn when applications reopen |
| 2 | Match System / Real World | 4 | "A water outage in Block C… the committee inspects again on Monday", relative timing ("Running now", "Still ahead"), no constitution jargon |
| 3 | User Control and Freedom | 3 | Tabs, back to all committees, working in-page anchors; the at-a-glance strip hides its scrollbar and relies on two arrows for the fifth card |
| 4 | Consistency and Standards | 2 | Four date formats on one page, two roster treatments on `/team`, "Not taking applications this round" repeated verbatim in two bands |
| 5 | Error Prevention | 3 | Labelled, constrained form fields; the page refuses to invent a recruitment state; missing data drops a section rather than printing zeros |
| 6 | Recognition Rather Than Recall | 3 | Section names and glance labels are plain; a programme's timing, state and record are three separate readings of the same programme |
| 7 | Flexibility and Efficiency | n/a | Persuade surface; no power path to accelerate |
| 8 | Aesthetic and Minimalist Design | 2 | Three of six landing bands hold a single left-hand column in a 1,440px band; the page is 4,476px tall and reads half-finished at desktop |
| 9 | Error Recovery | 3 | Offline/bundled state is honest and quiet; it also removes the only programme and news content, leaving a 1,826px shell |
| 10 | Help and Documentation | n/a | Persuade surface; the constitution link and the recruitment explainer are the help |
| **Total** | | **23/32** | **72% — Good** |

## Design Specificity Verdict

**LLM assessment**: This is authored, not templated. The spine — inspect, log, escalate, publish — is the committee's own operating loop, and it is stated once in the hero and again as a programme ledger with states. The at-a-glance cards (register, records, news, contact) are a specific answer to "what does this committee hold", not a generic stat row. The failure is compositional, not conceptual: the page was built on a fixed 1,216px track with sections that hold one narrow column, so at 1440 it reads as a layout still waiting for its second column.

**Deterministic scan**: `detect.mjs --json` on the template returned `[]`, exit 0 — no static findings. The browser overlay, run against the live DOM of the landing page, reported **5 anti-patterns, all `all-caps-body`**: 13px uppercase text with 1.56px tracking on 33, 37 and 39 characters. Those are the programme and event timing lines ("TUE 8 DEC · 17:00 · BLOCK C COMMON ROOM"). The static scan cannot see them because they are assembled at runtime from date parts.

**Visual overlays**: Injection succeeded in my headless capture browser only — no user-visible `[Human]` tab was opened, so nothing is highlighted in your browser. The detector's console output reported the five findings above and placed five overlay nodes in the page.

## Overall Impression

The Health Committee page has the best content argument of any committee page on the site and the emptiest desktop layout. Everything it says is earned and specific; most of what it does with space is not. On a 4,476px landing page, two bands (1,165px and 637px) carry a ~630px-wide column, the updates band leaves a 690px void between the copy and its dates, and the same 562px hero with the same credited stock photograph opens all three addresses. The single biggest opportunity is to make the wide screen pay for itself and to stop paying 562px of hero three times.

## What's Working

- **The glance strip is a real index.** Four cards in one view, each a counted fact that links to where the fact lives. It is the only part of the page that uses the full width without looking stretched, and it survives having fewer facts.
- **States are stated, not implied.** "Running now / Still ahead / Dates to be announced / Earlier in the term", each with its own dot treatment, and "3 sessions already held this term" instead of a second list of dates. The empty timing column on a finished programme is a thoughtful absence.
- **Honest refusal.** "Not taking applications this round" is printed instead of a dead CTA, and the offline state loses the programme and news bands rather than showing placeholders. Contrast is clean at both widths (0 text nodes under 4.5:1, 3:1 large), every image has alt text, no link or button is missing an accessible name, and the `Open` document links measure 62×48.

## Priority Issues

- **[P1] Wide screens are half-empty.** The landing page's programme band (1,165px) and news band (637px) both hold a single column about 630px wide inside a 1,440px band, and the updates band (461px) puts its dates at x=752 with 690px of emptiness after them. The news band is 637px tall for one 250px-wide item.
  **Why it matters**: at desktop the page looks unfinished rather than spacious, and on a 3G phone the reader still scrolls 4,000+px of bands whose content occupies a third of each. It is the first thing a partner or prospective student sees after the hero.
  **Fix**: let the news band run full width as a two-up (post + the "All news" link as a card), or sit it beside the updates list; bring the updates dates into the reading column instead of a fixed mid-page column; or cut the news band to its natural height.
  **Suggested command**: `$impeccable layout`

- **[P1] The 562px hero is paid three times.** `/leadership/committees/health`, `/team` and `/about` each open with the same headline, the same paragraph, the same credited photograph and the same tabs. On `/team` the hero is 562px of a 2,700px page — 21% — before the first name.
  **Why it matters**: two-thirds of the committee's content is a click away behind a hero that is identical on every view, so switching tabs feels like a full page load. On mobile it pushes the roster ~1,100px down.
  **Fix**: keep the full hero on the landing view only; on `/team` and `/about` compress to a title band (~200px) with the tabs, or keep the photograph but drop the paragraph.
  **Suggested command**: `$impeccable adapt`

- **[P1] The timing column shouts and wraps.** Programme and event timing is set 13px uppercase with 1.56px tracking, 33–39 characters long: "TUE 8 DEC · 17:00 · BLOCK C COMMON ROOM". At 1440 it wraps inside the 16rem column; at 390 it runs the full width in caps. This is what the detector's five `all-caps-body` findings name.
  **Why it matters**: dates are the most scanned information on the page, and uppercase plus wide tracking slows that scan and reads as an alarm rather than an appointment.
  **Fix**: sentence case the value ("Tue 8 Dec · 17:00 · Block C common room") and keep caps only for the eyebrow-scale labels; or split into a small date stack (day, time) with the venue on a second line.
  **Suggested command**: `$impeccable typeset`

- **[P2] Four date formats on one page.** "12 November 2026" (updates), "TUE 1 DEC · 9:00" (next up), "TUE 8 DEC · 17:00" (programme), "6 NOV 2026" (news), "report · 2 November 2026 · 277 KB" (documents), "November 2026" (milestones). On mobile the updates date also moves under its title and turns green.
  **Why it matters**: a reader comparing a notice with a document with a session has to re-parse the same fact in four shapes, and the green mobile date reads like a status rather than a timestamp.
  **Fix**: pick one human date ("Tue 8 Dec 2026") for all body text, with an uppercase micro-label only where a column demands it.
  **Suggested command**: `$impeccable clarify`

- **[P2] `/team` uses two people systems.** The chair and vice chair are 76px rows with initials discs and a role line; the remaining four are a bare two-column list with the role inline in grey beside the name, no rule, no disc.
  **Why it matters**: the same kind of object is styled two ways in one section, so a reader can miss the four members entirely (they read as a caption under the officers) and screen-reader order differs from the visual hierarchy.
  **Fix**: one row treatment for all six, with an officer marker rather than a different component.
  **Suggested command**: `$impeccable layout`

- **[P3] The first screen offers no action.** The landing hero's only affordances are the back link and the tab strip; the page's own offer, "Write to the committee", is 3,300px down, and its glance card is the fifth of five (four visible, so it needs an arrow press).
  **Fix**: add one honest hero action to the contact form anchor, next to the existing recruitment note.
  **Suggested command**: `$impeccable bolder`

## Persona Red Flags

**Jordan (first-timer)**: Lands on "Health Committee", reads the paragraph, then sees "Not taking applications this round" in grey with no date, no link and no explanation — a dead end if she came to join. The tab strip gives no hint that "The team" is a different page with different content, so she may never open it. "4 standing duties · Written into the constitution" sends her to a page to learn what the duties are.

**Casey (mobile, one-handed, 3G)**: The first screen is title, paragraph, note and photograph — no action, nothing tappable except tabs at about y=640. The page is ~4,000px; the programme's uppercase timing lines at 13px are the hardest text on the page to scan. One large credited hero image loads above the fold on every view. Positives: glance cards are full-width targets and the arrows are 44px.

**Riley (stress tester)**: A committee with no roster renders the glance strip as two cards (register, contact) in a 241px band across the full 1,440px — the empty row the carousel was designed to avoid, now that the strip only scrolls when it overflows. A document with no `file_url` prints its title and metadata with no `Open` link and no explanation. The offline render (the real state from this machine) drops to 1,826px: hero, two cards, one contact line, footer, with nothing telling the reader that the programme and news exist but could not be loaded.

## Minor Observations

- The contact offer appears twice within 700px on the landing page: the "Contact" glance card and the closing strip.
- "Updates from the committee." is the only section heading without an intro line; on desktop its dates sit in a column aligned to nothing else on the page.
- "Health notes." puts the single news item in a ~250px column and then a large gap before "All news →".
- On `/about`, the newsletter block ("Updates from this committee") sits between the contact copy and the contact form, so the band titled "Write to the committee" asks for an email subscription first.
- No Merriweather anywhere on this page — every heading is Inter 700. That matches the site's `PageHero`, but the editorial serif pull-note the rest of the site uses is absent, so the page reads flatter than its neighbours.
- Shared header/footer targets are under 44px (nav links 20px tall, social icons 40×40). Outside this page's scope, but they set the tap-size floor the page inherits.
- The hero's recruitment note disappears in the offline state, which is arguably correct but leaves the two states looking like different pages.

## Questions to Consider

- If the programme and the news are the two reasons this page exists, why do they share the smallest column on the page?
- Would the page lose anything by giving `/team` and `/about` a 200px title band instead of the full hero?
- Which one date format would you defend if a student had to compare a notice, a document and a session side by side?
- Is "Not taking applications this round" meant to be a footnote, or the page's second most important fact?

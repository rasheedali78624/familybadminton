# Pemberani Tournament · Edition 3.0

Campaign site, live scores, fixtures, standings and bracket for the Pemberani Badminton Club tournament.
Static site for GitHub Pages, with Firebase Realtime Database for live scoring. No build step and no frameworks:
plain HTML, CSS and JavaScript modules.

**Edition 3.0:** Saturday 5 December 2026 · 10 AM – 5 PM · Andalas Sports Complex · Courts C4 and C5.

Both Edition 3.0 pages have an **EN / BM** switch at the top. The choice is remembered on that phone, and phones set to Malay open in BM.

| Page | Who uses it |
| --- | --- |
| `index.html` | Everyone: the Edition 3.0 story (hero, statement, champions, format, players and pots, prizes) with a short "on court now" strip linking to the Match Centre |
| `live.html` | The Match Centre: live courts, latest results, match of the day, fixtures, standings with the qualification race, bracket and pairs. Share this on the day |
| `score.html` | Umpires and committee: tap-to-score console (sign-in required) |
| `draw/` | The live group draw: audience screen (`draw/`) and organiser panel (`draw/control.html`). See `draw/README.md` |
| `edition2/` | Edition 2.0 site and e-certificates, kept as an archive (`cert.html` in the root redirects there) |
| `family/` | Family Badminton: the latest session (currently #7 "The Final Rally", Closing Night, Tue 29 Dec 2026). `family-scoreboard.html` redirects here |
| `family-session-3.html` … `family-session-6.html` | Family sessions #3 Sunset Smash, #4 Monsoon Rally, #5 Pocket Arena and #6 Prime Time, read-only archives |
| `family-night-2.html` | Family Night #2 (Diwali Edition, 19 Nov 2026), read-only archive |
| `family-night-1.html` | Family Night #1 (8 Oct 2026), read-only archive |

## Files

```
index.html            Edition 3.0 campaign page
live.html             Edition 3.0 match centre
score.html            scorer console
css/e3.css            Edition 3.0 styling
css/style.css         scorer console base styling
js/config.js          ← dates, pairs, groups, rules, prizes, photos. Edit this one.
js/e3/site.js         campaign page wiring
js/e3/live.js         match centre, standings, bracket, pair cards (shared by both pages)
js/e3/motion.js       scroll animations, nav, cursor, countdown
js/e3/i18n.js         EN / BM text (static page text and live labels)
js/logic.js           scoring rules, standings, bracket
js/store.js           Firebase / demo data layer
js/score.js           scorer console behaviour
js/firebase-config.js Firebase web config
assets/e3/            Edition 3.0 photos and the link-preview image (og.jpg)
```

## Try it without Firebase

- `index.html?demo` or `live.html?demo`: empty tournament. Scores are kept in this browser only.
- `index.html?demo=sim`: fills in simulated results (all group matches, quarter-finals, a live semi-final)
  so you can see standings, bracket and scoreboards working. Clear site data to reset.
- Open `score.html?demo` in another tab and score a rally: the other tab updates instantly.

To preview locally, run this from the project folder and open http://localhost:8765/?demo=sim:

```bash
python3 -m http.server 8765
```

## Players and pots

`POTS` in `js/config.js` holds the 24 players. Pot A is the eight past podium finishers, each with
their titles (`[place, edition]`, e.g. `[1, '2.0']` = Edition 2.0 champion); Pot B is everyone else.
The pots are only used to draw the pairs. The tournament groups (A and B, six pairs each) come from the draw.

## Match-day features

- **Phone tab bar** (Live, Fixtures, Table, Bracket, Players) on both pages, plus quick buttons in the hero.
- **Latest results** strip in the Match Centre.
- **Standings:** top four in gold, 5th and 6th dimmed, ▲▼ arrows for 8 seconds when a result changes the order, and any row opens that pair's match history.
- **Qualification race** under each table: wins, losses and matches left for every pair, the current 4th-place line, and
  Qualified / In the race / Eliminated. A pair is only marked qualified or eliminated when it is mathematically certain;
  once the group is finished, the final table (with tiebreaks) decides.
- **Match of the day** and highlight cards (closest finish, biggest comeback, longest match, biggest win), worked out from the
  rally-by-rally scores the scorers enter. Each card shows a different match when there are enough to choose from.
- **Champion announcement** appears automatically at the top of both pages when the final is scored.

## Before the day: what to update in `js/config.js`

1. **The draw.** Replace each placeholder pair with the real one, then set `DRAW_CONFIRMED = true`:
   ```js
   { id: 'g1p1', name: 'Rasheed & Pok', players: ['Rasheed', 'Pok'] },
   ```
   Keep the `id`s as they are (`g1p1`…`g1p6` for Group A, `g2p1`…`g2p6` for Group B). Pair 1–6 order follows the
   group poster, which decides the order of play (`GROUP_ORDER`).
2. **Knockout rules.** The captain said "15 points, best of 3". The config assumes win by 2, capped at 21
   (`knockout: { bestOf: 3, target: 15, deuce: true, cap: 21 }`). Change `cap` or `deuce` if the captain decides otherwise.
3. **Prize amounts.** Update the Rewards text in `index.html` (English) and the `pz.cash` line in `js/e3/i18n.js` (BM).
4. **Photos.** Upload them to `assets/e3/` using these names, then list them in `PHOTOS`:

   | File | Where it shows | Best shape |
   | --- | --- | --- |
   | `hero.jpg` | Full-screen opening, behind the title | Landscape, action, subject on the right |
   | `story-1.jpg`, `story-2.jpg`, `story-3.jpg` | Behind "This is not just a game" lines | Landscape or portrait, dramatic |
   | `champions-e2.jpg` | Defending champions (Muizz & Daus) | Portrait (4:5) |
   | `gallery-01.jpg` … `gallery-16.jpg` | Drag-to-scroll gallery (set `GALLERY_COUNT`) | Any |

   Example: `export const PHOTOS = ['hero', 'champions-e2'];` and `export const GALLERY_COUNT = 9;`
   Phone photos are fine. Keep each under about 500 KB (long side about 2000 px). The site greys and darkens them to fit the look.

## Firebase: one change needed for Edition 3.0

Edition 3.0 stores scores under `/pt3`, so Edition 2.0 results under `/pt2` stay untouched.
In the [Firebase console](https://console.firebase.google.com/project/pemberani-badminton) go to
**Realtime Database → Rules** and add a `pt3` block next to the existing `pt2` block, with the same rules:

```json
"pt3": {
  ".read": true,
  ".write": "auth != null && root.child('admins').child(auth.uid).val() === true"
}
```

Click **Publish**. Scorer accounts and the `admins` list from Edition 2.0 keep working.

If Firebase can't be reached, the pages fall back to demo mode and show a yellow "Demo" badge, so a broken connection is visible.

## On the day

- **Share `live.html`** in the WhatsApp group. It loads fast and goes straight to the scores.
- **Umpires** open `score.html`, sign in, and pick their court (**C4 · Group A** or **C5 · Group B**). Tap **Start**,
  choose who serves, then tap a team's panel for every rally. Groups stop at 21; knockouts are best of three to 15.
  **Undo** reverses the last rally, even after a match has ended.
- **Knockouts fill themselves** once both groups are done (top 4 cross over: A1 v B4, B2 v A3, B1 v A4, A2 v B3).
  For a tie that needs a committee decision, use **Committee tools → Knockout draw overrides**.
- **Wrong result?** **Committee tools → Correct a result** resets a match so it can be rescored.

## Design notes

- Scroll animations use CSS `position: sticky` and one small scroll handler, with no animation library, so it stays smooth on cheaper phones.
- Visitors with "Reduce Motion" switched on get gentle fades instead of movement, and the statement lines are shown one after another.
- Any new text needs a BM version: add a `data-i18n` key in the HTML and the translation in `js/e3/i18n.js`.

## Thursday Family Night

**Firebase rule for the family scoreboard.** In the Firebase console go to **Realtime Database → Rules** and make sure
this block is inside `"rules": { … }`, next to `pt2` / `pt3` (don't remove the others), then click **Publish**:

```json
"familyNight": {
  ".read": true,
  "scores": {
    "$round": {
      ".write": "$round.beginsWith('n')",
      ".validate": "newData.hasChildren(['a', 'b'])",
      "a": { ".validate": "newData.isString() && newData.val().matches(/^([0-9]|[12][0-9]|30)?$/)" },
      "b": { ".validate": "newData.isString() && newData.val().matches(/^([0-9]|[12][0-9]|30)?$/)" },
      "t": { ".validate": "newData.isNumber()" },
      "$other": { ".validate": false }
    }
  }
}
```

Anyone with the link can enter scores (no sign-in), but only scores 0–30 for Night #2 onwards; Night #1's results are
read-only. If saving is refused anyway, the page says why (e.g. `PERMISSION_DENIED`) and keeps every score on that phone,
then sends them by itself once the database accepts them.


`family/` holds the latest session; `family-scoreboard.html` redirects there so old links keep working.
When a session is over, copy `family/index.html` to `family-night-N.html` (make the inputs read-only) and build the next one in `family/`.

- **Night #2 · Diwali (19 Nov 2026, moved from a cancelled 5 Nov):** 15 rounds = every possible 2-vs-2 match-up of the 5 players exactly once.
  Three sets of five; each player sits out once per set and never twice in a row. After round 10 every pair has
  partnered twice (a fair place to stop); after round 15, three times. Scores are stored under
  `familyNight/scores/n2b0` … `n2b14` (the cancelled 5 Nov date used `n2r`). Night #1 used `r0` … `r9` in the same node, so no rule changes are needed.

- **Session #3 · Sunset Smash (Sat 21 Nov 2026, 5–7 PM, Andalas Sports Complex):** the usual five (Cikgu couldn't make it).
  Main event: 10 rounds at ~9 min (finishes ~6:30 PM). Each round 4 play and 1 rests; everyone plays 8 and rests 2, once per
  set of 5 rounds and never twice in a row; every two players partner exactly twice and face each other 4 times. Optional
  bonus set (rounds 11–15) as time allows: once the main event is complete, every bonus game counts, even if only one
  or two are played (the standings and poster then say who played how many).
  "Generate tonight's poster" draws the results poster on the phone (share or save). Scores under
  `familyNight/scores/n3b0` … `n3b14` (the six-player plan used `n3r`); the existing rules already allow them.

  Archived read-only at `family-session-3.html`.

- **Session #4 · Monsoon Rally (Thu 10 Dec 2026, 8–10 PM, Andalas Sports Complex):** the usual five, monsoon-night theme
  (floodlights, animated rain and window drops, lightning bolt, a shuttle flying over a wet, reflective court). Same fair 15-round format as Session #3 with the players placed in different
  slots, so no round repeats Sunset Smash: main event of 10 rounds (everyone plays 8, rests 2, partners each other twice),
  then a bonus set where every game counts. Planned at 9.5 min a round (main event ≈ 9:35 PM). Scores under
  `familyNight/scores/n4b0` … `n4b14`.
  Archived read-only at `family-session-4.html` (final: Kishan champion 6–3, round 12 of the bonus set included).

- **Session #5 · Pocket Arena (Sat 12 Dec 2026, 4–6 PM, Arena 89):** the usual five, candy daytime theme with a real
  3D toy stadium in the header (`family/arena3d.js`, Three.js r160 + GSAP 3.12.5 served from `family/vendor/`, no CDN).
  The players are little toys who walk to their court spots for the current round; the resting player sits on the bench
  as umpire; a shuttle rallies between them; winners jump and confetti falls when a round is scored; the scoreboard
  shows the round. Tap the court to change the camera (GSAP camera moves).
  - **Lite mode** (battery saver): a still picture `family/pocket-arena-lite.webp` instead of WebGL. Chosen automatically
    for reduced motion, data saver, under 4 GB memory, 2 or fewer cores, no WebGL, battery under 20% and not charging,
    or a measured frame rate under ~22 fps after the intro. The 🔋/✨ button switches by hand and is remembered on that phone.
    `?mode=3d` or `?mode=lite` forces one. The 3D scene renders at most 30 fps, caps the pixel ratio at 1.75, and
    pauses when scrolled off-screen or the tab is hidden; Three.js is only downloaded in 3D mode.
  - **Fun extras:** a 🎲 twist card on the round on court (optional fun rules, tap to reveal), a 🔥 flame on anyone with
    3+ wins in a row, and a "Thriller!" / "Demolition!" cheer when a round is scored.
  - Same fair 15-round format; rounds 1–3 are match-ups there was no time for on Thursday. Planned at 9.5 min a round
    (main event ≈ 5:35 PM). Scores under `familyNight/scores/n5b0` … `n5b14`.

  Archived read-only at `family-session-5.html` (final: Rasheed champion 7–2, +42; round 10 was skipped and bonus
  round 11 played, so all 10 games played count). The 3D still works there, loaded from `family/arena3d.js`.

- **Standings rule (from Session #5 on):** every scored game counts, once 5 games are in, whether it is a main round,
  a bonus round, out of order or after a skipped round. Ranked by wins, then points difference, then points scored; the
  P column and the heading say who played how many, and skipped main rounds are named. Half-typed or level scores
  are ignored until fixed. Checked against an independent calculation on 314 score sheets.

- **Session #6 · Prime Time (Thu 17 Dec 2026, 8–10 PM, Andalas Sports Complex):** a full redesign, no 3D. Dark
  "broadcast" look: Anton display type, volt-lime accent, floodlight glows, film grain, a sticky top bar
  (Live · Rounds · Table · Poster), a live countdown to first serve that turns into "court time left", a results
  ticker, an "on court now" panel with a jump-to-score button, player cards with win bars, a 15-step progress bar
  in the pace tracker, and a table with each player's last-5 form. Twist cards, hot streaks and cheers carry over.
  New schedule: rounds 1–4 are four of the five match-ups not reached on Saturday (the fifth, round 14, can't fit a
  fair main event). Planned at 10 min a round (main event ≈ 9:40 PM). Scores under `familyNight/scores/n6b0` … `n6b14`.
  **Moved to Thu 24 Dec 2026 (Christmas Eve), same time and place**: 17 Dec didn't go ahead and nothing was scored,
  so the same page, schedule and `n6b` keys are reused with the new date and a small Christmas Eve touch.

  **Final design (replaces the lime version described above):** midnight navy, champagne gold and ivory, set in Sofia Sans
  Extra Condensed. The idea is one image: a shuttlecock falling like the Christmas star, sixteen gold trails from its sixteen
  feathers (`family/art/shuttle-comet.svg`, drawn from real shuttle geometry), and the same shuttle seen head-on as the
  event's emblem (`feather-star.svg`). Things worth knowing:
  - **Match centre:** the court from above, each player's name in their own service court, the umpire at the net post. Once
    play starts the titles shrink so the score boxes and Quick score are on the first screen of a phone.
  - **Two ways to score:** type in the big boxes (after two digits it moves to the other box by itself), or **Quick score**:
    tap the winner, tap the other score, save. "Fix this score" reopens the latest result. An unusual final score still
    counts but asks for a second look. If someone else saves a score while you are typing, your round stays put until you finish.
  - **Kits:** each player has their own shirt, used everywhere including the poster: Mama hoops, Kishan sash, Jishnu stripes,
    Rasheed chevron, Geeta halves. The line-up is a podium that grows with every win.
  - **No CDN:** fonts in `family/fonts/`, the Firebase SDK in `family/vendor/firebase-rtdb.min.js` (10.12.2, app + realtime
    database only), art in `family/art/`. The page only talks to the database.
  - `?demo=0` shows the empty page, `?demo=N` fills N rounds. Printing the page (or saving it as a PDF) gives a light version.
  - **Final result (24 Dec):** Rasheed champion 7–2, +22; 11 games (all ten main rounds and bonus round 11).
  - Half an hour after 10 PM, if at least 5 games are in, the match centre settles on the winner; rounds can still be corrected below.
  - **To archive it:** copy `family/index.html` to `family-session-6.html`, set `ARCHIVE = 'Thu 24 Dec'` near the top of the
    script, put `family/` in front of the `fonts/`, `art/` and `vendor/` paths, drop `../` from the past-session links, and
    update the title and `og:url`.

  Archived read-only at `family-session-6.html`.

- **Session #7 · The Final Rally (Tue 29 Dec 2026, 8–10 PM, Andalas Sports Complex):** Closing Night, the last session of
  2026, as a bright year-end party: bunting, paper confetti and blocks of sunshine yellow, hot pink, turquoise and grape. The
  match is played on a real court drawn in CSS 3D with sticker shirts that bounce, and the score boxes are split flaps. No 3D library and no CDN: CSS 3D, SVG and one small canvas that stops when nothing is moving.
  - **Six players:** the usual five plus **Karthik, a guest** (`GUESTS` in the page adds the tag). Karthik is ranked on the
    night like everyone else, but is not part of the 2026 totals. Two people sit out each round: `sit` lists the umpire
    first, then whoever is resting.
  - **12 rounds, not 15:** 10 main and 2 bonus. Mama plays the odd rounds only (5 games), and round 11 is his optional sixth.
    The others play 7 main games each. After all 12: Kishan and Geeta 9, Rasheed, Jishnu and Karthik 8, Mama 6.
  - **Skipping a round:** "Skip to round 12" stores blank scores with a time, `{a:'', b:'', t}`, which the rules already
    allow. It syncs to everyone, is named in the table and on the poster, and can be undone in the rounds list.
  - **Ranking for this session only:** win rate, then points difference per game, for players with at least 5 games. Compared
    exactly, not on rounded numbers; players level on both share the place. Places appear once four players have 5 games
    (usually after round 7), so nobody is first just for being first to 5.
  - After a result the board holds it for two seconds before the next pair walks on; touching the board skips the wait.
  - Sound can be switched off at the top; reduced-motion phones get no flips, lean, shuttle or confetti.
  - Poster button also offers short messages for the family chat. Preview with `?demo=N`, or `?demo=12&skip=11`.
  - Scores under `familyNight/scores/n7b0` … `n7b11`, phone copy `fn7b-scores`. Archive it like Session 6, with
    `ARCHIVE = 'Tue 29 Dec'`; only `fonts/` and `vendor/` need the `family/` prefix.

`SESSION-PROMPT.md` is a copy-paste brief of the whole project (players, history, the per-session steps, schedule
and standings rules, features, testing) for starting a new chat.

# Family Badminton: session page brief

Paste everything below into a new chat, then fill in **This session** at the end.

---

## The project

- A family badminton group with five regular players: **Mama, Kishan, Jishnu, Rasheed, Geeta**. Doubles, first to 21 (deuce allowed, up to 30).
- Every session gets its own themed, phone-first live scoreboard page. Everyone opens the same link, types scores in, and sees them update instantly.
- No Pemberani branding on the family pages.
- Repo: `github.com/rasheedali78624/familybadminton` (static site on GitHub Pages).
- Live page: https://rasheedali78624.github.io/familybadminton/family/ (`family/index.html` is always the latest session; `family-scoreboard.html` redirects there so old links keep working).

## Session history

| # | Name | Date, time, venue | Score keys | Page now | Result |
|---|---|---|---|---|---|
| 1 | Night #1 | 8 Oct 2026 | `r0`–`r9` | `family-night-1.html` | — |
| 2 | Diwali Edition | 19 Nov 2026 | `n2b0`–`n2b14` | `family-night-2.html` | — |
| 3 | Sunset Smash | Sat 21 Nov, 5–7 PM, Andalas Sports Complex | `n3b…` | `family-session-3.html` | — |
| 4 | Monsoon Rally (rain theme) | Thu 10 Dec, 8–10 PM, Andalas | `n4b…` | `family-session-4.html` | Kishan 6–3 (bonus round 12 included) |
| 5 | Pocket Arena (3D toy stadium) | Sat 12 Dec, 4–6 PM, Arena 89 | `n5b…` | `family-session-5.html` | Rasheed 7–2, +42 (round 10 skipped, bonus 11 played) |
| 6 | Prime Time (midnight and champagne broadcast design, falling-shuttle Christmas star) | Thu 24 Dec (Christmas Eve), 8–10 PM, Andalas; first planned for 17 Dec, not played | `n6b…` | `family/` (live) | — |

## The drill for every new session

1. **Archive** the current `family/index.html` as `family-session-N.html` (read-only): add "(archive)" to the title, change `og:url`, make score inputs `readonly`, stop saving (`onScoreChange` returns), status text "Archive: final results from <date>", hide the pace tracker, poster button "Generate the results poster", footer "This is the archive of Session #N (final results). Go to the latest session →", and fix relative paths (the archive lives at the repo root, not in `family/`). From Session 6 the page has an `ARCHIVE` constant that does the read-only part: set it to the date and fix the paths.
2. **Build the new page** in `family/index.html`: new theme and name, date/time/venue, score keys `n<N>b0`–`n<N>b14`, phone storage key `fn<N>b-scores`, start/end times, minutes per round (about 10), the new schedule, set names, and past-session links in the footer.
3. **Link preview**: a 1200×630 image `family/<theme>.jpg`, and the `og:` tags in both `family/index.html` and `family-scoreboard.html` (bump `?v=` so chat apps refresh it).
4. **README**: add a section for the session.
5. **Test** (checklist below).
6. **Ship**: commit on the working branch, push, open a pull request and merge it, then confirm the GitHub Pages deploy finished.
7. **Report back** with phone screenshots and a sample poster.

## Schedule rules (5 players)

- 15 rounds = every possible 2-vs-2 match-up exactly once, in 3 sets of 5 rounds. Each round 4 play and 1 rests; the resting player is the umpire.
- **Main event = rounds 1–10**: everyone plays 8 and rests 2 (once per set, never twice in a row); every two players partner exactly twice and face each other exactly 4 times; no partnership in two rounds back to back.
- **Bonus set = rounds 11–15**: after all 15, everyone has played 12, rested 3 and partnered each other 3 times.
- For a new session, reorder/relabel so match-ups not reached last time come first, and check every rule above with a script before using it.

## Standings rules (fixed after real mistakes, don't change)

- Every game with a final score counts once at least 5 games are in: main or bonus, played out of order, or after a skipped round. Sometimes only 1–2 bonus games are played; they still count.
- A score counts only when both boxes are filled and the scores differ. Half-typed or level scores are ignored.
- Rank by wins, then points difference, then points scored; players level on all three share the rank.
- Show a P (played) column, a heading that says who played how many (e.g. "11 games: Kishan, Rasheed, Jishnu & Geeta played 9 · Mama played 8"), and name any skipped main rounds.
- The win–loss under each player, the table, the heading, the poster and the poster note must all agree.
- Verify against an independent calculation (e.g. Python) on many score sheets: main only, partial bonus (1 or 2 games, any rounds), all 15, skipped rounds, ties.

## Features every page keeps

- **Live sync**: Firebase Realtime Database, project config already in `family/index.html`; node `familyNight/scores/<key>` holding `{a, b, t}` (scores as strings 0–30, `t` = finish time). Save to the phone first (localStorage with a "pending" flag), then send; show a status line ("Live", "Offline: saved on this phone", "Not syncing (code)"); resend pending scores when back online. The database rules block is in the README (keys starting with `n` are writable).
- **Live view**: who's on court now (with the umpire and up next), player cards with win–loss, a 🔥 hot-streak badge for 3+ wins in a row, "umpire" tag on the resting player.
- **Quick score**: tap the winner, tap the other score, save. Someone typing must never lose digits or have the round change under them because another phone saved.
- **Round cards** grouped by set, big tap-friendly score boxes, winner highlighted, a checkpoint note after round 10.
- **Pace tracker**: planned time per round until 2 rounds are scored, then real pace; says whether the main event and bonus set fit before the end time.
- **Standings table** (with last-5 form) following the rules above.
- **Results poster** drawn on a canvas on the phone (share or save): champion, 2nd and 3rd, highlights (match of the night, biggest win, best partnership, unluckiest record or top scorer), full table, footer stats.
- **Fun extras**: a tap-to-reveal "twist" card for the round on court (optional fun rules that don't change scoring), a cheer pop-up ("Thriller!", "Demolition!") with confetti when a round is scored.
- **Testing hooks**: `?demo=N` fills N rounds with fake scores and saves nothing; `window.__drawPoster` returns the poster canvas.

## Design preferences

- Phone first: test at iPhone 14 Pro Max size. Readable at night under court lights, big tap targets.
- A different, attractive theme each session, built around one strong idea rather than a set of effects. It should feel like a proper televised badminton event with family warmth. Avoid the usual AI look: generic gradients, glowing borders, pills, rounded cards everywhere, lots of emoji, tiny text.
- Each player keeps their own kit: Mama hoops, Kishan sash, Jishnu stripes, Rasheed chevron, Geeta halves.
- The scoreboard is a tool first: score entry, readability and reliability beat decoration.
- If 3D is ever used (Three.js + GSAP), keep a lite still-image fallback for slow phones and low battery, cap the frame rate and pause when off-screen.
- Keep everything in the repo (fonts, Firebase SDK, art), not on a CDN.

## Testing checklist

- Phone-size screenshots of the header, live view, round cards, table and poster; no page errors in the console.
- Demo mode, plus real scores loaded through localStorage with the Firebase script blocked.
- The standings verification above.
- Two phones syncing against the Firebase emulator with the README rules: normal save, no signal then recovery, a refused write.
- The newest archive page still loads with its final results and makes a poster.

## This session (fill in)

- Session number and name/theme idea:
- Date, start and end time:
- Venue:
- Players (default: the usual five) and any changes (someone away, a guest, a new player):
- Anything special (e.g. carry over unplayed match-ups, a holiday theme):

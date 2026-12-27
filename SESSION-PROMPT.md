# Family Badminton handoff

Everything a new chat needs to build the next session page. Paste it all, then add your theme and ideas in section 2.

## 1. The project

- Five family players, doubles, first to 21 (deuce allowed, 30 maximum): **Mama (he), Kishan, Jishnu, Rasheed, Geeta**.
- Each session gets its own themed, phone-first live scoreboard. Everyone opens one link, types scores, and all phones update.
- Live page: https://rasheedali78624.github.io/familybadminton/family/
- Repo: `rasheedali78624/familybadminton`, a static site on GitHub Pages with no build step. `family/index.html` is always the newest session; `family-scoreboard.html` redirects to it.
- No Pemberani branding on family pages. The rest of the repo is a separate tournament site: leave it alone.

## 2. Next session: Session 7, the last one of 2026

- **Date:** Tuesday 29 December 2026, 8:00 to 10:00 PM (Malaysia time)
- **Venue:** Andalas Sports Complex (assumed, please confirm)
- **Players:** the usual five
- **Mama plays only 5 or 6 games** because he gets tired. The others play as usual.
- **Theme:** new, and the final one of 2026. Name and idea: ______
- **Anything else you want:** ______

### Schedule (worked out and checked, use as it is)

Mama plays the odd rounds, so he always rests between games. Rounds 1 to 10 are the main event and give him 5 games. Round 11 is his optional sixth. Rounds 11 and 12 are the bonus.

| Round | Team A | Team B | Rests / umpire |
|---|---|---|---|
| 1 | Geeta & Mama | Jishnu & Kishan | Rasheed |
| 2 | Kishan & Rasheed | Geeta & Jishnu | Mama |
| 3 | Kishan & Mama | Jishnu & Rasheed | Geeta |
| 4 | Geeta & Rasheed | Jishnu & Kishan | Mama |
| 5 | Rasheed & Mama | Geeta & Jishnu | Kishan |
| 6 | Jishnu & Rasheed | Geeta & Kishan | Mama |
| 7 | Kishan & Mama | Geeta & Rasheed | Jishnu |
| 8 | Kishan & Rasheed | Geeta & Jishnu | Mama |
| 9 | Jishnu & Mama | Geeta & Kishan | Rasheed |
| 10 | Geeta & Rasheed | Jishnu & Kishan | Mama |
| 11 (bonus, Mama's optional 6th) | Jishnu & Mama | Kishan & Rasheed | Geeta |
| 12 (bonus) | Jishnu & Rasheed | Geeta & Kishan | Mama |

- Games after round 10: Mama 5, Rasheed 8, Geeta 9, Kishan 9, Jishnu 9. After 12: Mama 6, Rasheed 10, Geeta 10, Kishan 11, Jishnu 11.
- Nobody else gets a rest in the even rounds, because all four are needed on court. Rasheed and Geeta get the extra rest because they played the most games this year.
- Over 12 rounds the other four partner each other exactly 3 times each, and Mama faces each of them exactly 3 times. No partnership happens twice in a row. Rounds 1, 2 and 3 are match-ups not reached on 24 December.
- If Mama stops at 5, skip round 11 and play round 12.

### Decision needed: how to rank this session

The normal rule is most wins. With 5 or 6 games against 8 to 11, Mama could win every game and still not come first. **Recommended for this session only: rank by win rate (wins divided by games), then points difference per game, for anyone with at least 5 games.** Show W, L, games played and win rate so it is clear. If you prefer the usual rule, say so.

## 3. Sessions so far

| # | Name and theme | When and where | Games | Champion | Score keys | Page |
|---|---|---|---|---|---|---|
| 1 | Night #1 | Thu 8 Oct, 8 PM | 10 | Rasheed 6–2 | `r0`–`r9` | `family-night-1.html` |
| 2 | Diwali Edition | Thu 19 Nov, 8–10 PM, Andalas | 12 | Mama 5–3 (first ten rounds) | `n2b…` | `family-night-2.html` |
| 3 | Sunset Smash | Sat 21 Nov, 5–7 PM, Andalas | 12 | Kishan 8–2 | `n3b…` | `family-session-3.html` |
| 4 | Monsoon Rally, rainy night | Thu 10 Dec, 8–10 PM, Andalas | 11 | Kishan 6–3 | `n4b…` | `family-session-4.html` |
| 5 | Pocket Arena, 3D toy stadium | Sat 12 Dec, 4–6 PM, Arena 89 | 10 | Rasheed 7–2 | `n5b…` | `family-session-5.html` |
| 6 | Prime Time, Christmas Eve, navy and gold, falling-shuttle star | Thu 24 Dec, 8–10 PM, Andalas | 11 | Rasheed 7–2 | `n6b…` | `family/` until archived |

Mama keeps the Diwali title: it was decided over ten rounds on the night and only points difference separated three players.

**2026 so far: 6 sessions, 66 games, 2,437 points**

| Player | Played | Won–lost | Win rate | +/− | Points | Titles |
|---|---|---|---|---|---|---|
| Rasheed | 54 | 37–17 | 69% | +159 | 1,078 | 3 |
| Kishan | 53 | 32–21 | 60% | +61 | 1,001 | 2 |
| Geeta | 54 | 23–31 | 43% | −67 | 962 | 0 |
| Mama | 50 | 20–30 | 40% | −60 | 893 | 1 |
| Jishnu | 53 | 20–33 | 38% | −93 | 940 | 0 |

The year posters were made with these totals, so they need updating after Session 7.

## 4. Steps for a new session

1. **Archive** the current page: copy `family/index.html` to `family-session-6.html`, set `ARCHIVE = 'Thu 24 Dec'` near the top of the script (makes it read-only), put `family/` in front of the `fonts/`, `art/` and `vendor/` paths, drop `../` from the past-session links, and change the title and `og:url`.
2. **Build** the new `family/index.html`: theme, name, date, venue, the schedule above, keys `n7b0` onwards, phone storage key `fn7b-scores`, start and end times, and a link to the Session 6 archive in the footer.
3. **Change everything that assumes 15 equal rounds**: set sizes (10 main + 2 bonus), the checkpoint text, "everyone plays 8", the pace tracker, demo mode, poster and ranking.
4. **Link preview**: a 1200 × 630 image, with the `og:` tags in `family/index.html` and `family-scoreboard.html`. Raise the `?v=` number so chat apps refresh it.
5. **Test** (section 8), update `README.md` and this file, open a pull request, merge, and confirm the site has updated.
6. **After the session**: check the scores, make the results poster, and update the year totals.

## 5. Scoring rules that must not change

- Every finished game counts once 5 games are in: main or bonus, out of order, or after a skipped round. Often only one bonus game is played.
- A game counts only when both scores are in and they differ.
- Usual ranking: wins, then points difference, then points scored. (Session 7 may use win rate, see section 2.)
- Always show games played, and say who played how many when it is uneven. Name any skipped rounds.
- The table, player records, heading and poster must always agree.

## 6. What every page has

- Who is on court, the umpire and who is next, with two large score boxes.
- **Quick score**: tap the winner, tap the other score, save. Plus "Fix this score" for the latest result.
- Player line-up with records, a flame for 3 or more wins in a row, and an umpire label.
- All rounds with editable scores, a checkpoint after round 10, a pace tracker, a live clock and a LIVE sign.
- Table with last-5 form, and a results poster drawn on the phone to share or save.
- Optional twist cards, plus a cheer and confetti after each game.

**How it saves:** Firebase Realtime Database, node `familyNight/scores/<key>`, each game stored as `{a, b, t}` (scores as text, `t` = finish time). It saves on the phone first and sends later if there is no signal. Someone typing must never lose digits or be moved to another round because another phone saved. The database rules are in `README.md` and already allow any key starting with `n`.

**Files:** one HTML file with its CSS and script inside, plus `family/fonts/`, `family/art/` and `family/vendor/` (Firebase SDK). No CDN. `?demo=N` fills N rounds without saving; `window.__drawPoster` returns the poster.

## 7. Design taste

- A new theme every time, built on one strong idea. Don't reuse earlier looks: Diwali, sunset, rain, 3D toy stadium, navy and gold with the falling shuttle, or red, black and white (the year posters).
- It should feel like a real sports event with family warmth. Premium, bold, easy to read at night.
- Avoid the usual AI look: generic gradients, glowing borders, pills, rounded cards everywhere, lots of emoji, tiny text.
- Player shirts can carry over: Mama hoops, Kishan sash, Jishnu stripes, Rasheed chevron, Geeta halves.
- Phone first. Scoring must be easy with one hand. Function beats decoration. Respect reduced motion.
- Posters: tall phone size (2160 × 3840), high quality, with stats and graphs. Messages for the family chat: short, warm, no stats.

## 8. Tests before going live

- Schedule checked by a script, separately from the code that made it.
- Table compared with an independent calculation on many score sheets: main only, one or both bonus games, skipped rounds, Mama on 5 and on 6 games, ties.
- Two phones syncing on the Firebase emulator with the README rules: normal save, no signal then recovery, a refused save. Never test by writing to the real scores.
- Before, live, late and after states; large and small phones, tablet and desktop; no errors and no sideways scrolling.
- Poster checked for long names, joint winners and names with a tail like the J in Jishnu.
- The Session 6 archive still opens with its final results and poster.

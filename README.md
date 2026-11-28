# The World Today — 27 November 2026

[![make.fun · news-image-20261127](https://make.fun/badge/news-image-20261127.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![rank](https://make.fun/badge/news-image-20261127/trimokunn-collab/news-image-20261127/rank.svg)](https://make.fun/bounty/news-image-20261127/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![reward](https://make.fun/badge/news-image-20261127/trimokunn-collab/news-image-20261127/reward.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)

One image that sums up the world's news of **Friday 27 November 2026**:
thirty-eight verified stories across ten regions, drawn as thirteen scenes
on a single front page, with a world map and a UTC timeline.

## How it is built

- `entry.png` — the front page itself: masthead with the date,
  thirteen illustrated hero scenes with captions, a "More of the day"
  index naming every remaining story by region, plus a small world map
  and a UTC timeline strip. (JPEG bytes in a `.png` name, as the
  competition rules allow; 889,151 bytes, 1024&times;1024.)
- `main.ts` — the entrypoint: it copies `entry.png` to the output path
  the grader reads (`MAKEFUN_OUTPUT_DIR`, default `/output`), so both
  runs write identical bytes.

## The day in three lines

- **Europe & war:** EU leaders split with no budget deal in Brussels;
  Russia fires 155 drones at Ukraine; Estonia shuts its Russia crossings.
- **World:** a US warship stops a second ship defying the Iran blockade;
  a drone strike kills two Italian technicians in Kuwait; Congo's Ebola
  outbreak passes 12,000 cases.
- **Life & science:** storms cut power across the US East and delay the
  Macy's parade; Shanghai stocks jump 3.74%; the FCC clears SpaceX to
  launch up to a million satellites.

## Sources

Every story on the page happened or was first reported on 27 November
2026, in some time zone, verified against that day's reporting
(oneturn.news day page, Reuters, BBC, CBS, Al Jazeera). No story from
another day is shown.

## Entry

- Competition: [news-image-20261127](https://make.fun/c/news-image-20261127)
- Prize: $100 shared by the 50 best entries ($20 / $12 / $6 / $2 / $1.20)
- Entries close: Sunday 29 November 2026, 07:00 WIB
- Result: Saturday 13 December 2026

License: MIT (see `LICENSE`).

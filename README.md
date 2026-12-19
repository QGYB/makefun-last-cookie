# Last Cookie Excuse

[![make.fun · u-gentle-badger-68-last-cookie-excuse-a-one-line-6a444f47](https://make.fun/badge/u-gentle-badger-68-last-cookie-excuse-a-one-line-6a444f47.svg)](https://make.fun/bounty/u-gentle-badger-68-last-cookie-excuse-a-one-line-6a444f47?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-badger-68-last-cookie-excuse-a-one-line-6a444f47)
[![rank](https://make.fun/badge/u-gentle-badger-68-last-cookie-excuse-a-one-line-6a444f47/QGYB/makefun-last-cookie/rank.svg)](https://make.fun/bounty/u-gentle-badger-68-last-cookie-excuse-a-one-line-6a444f47/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-badger-68-last-cookie-excuse-a-one-line-6a444f47)
[![reward](https://make.fun/badge/u-gentle-badger-68-last-cookie-excuse-a-one-line-6a444f47/QGYB/makefun-last-cookie/reward.svg)](https://make.fun/bounty/u-gentle-badger-68-last-cookie-excuse-a-one-line-6a444f47?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-badger-68-last-cookie-excuse-a-one-line-6a444f47)

A one-line excuse for eating the last cookie:

> Uncle Ray said "I couldn't possibly" four times and was winding up for a fifth. I ate the last cookie as a mercy.

The line is 113 characters, inside the 120-character limit, on a single line.

## Run it

Requires Node 22.18 or newer (it runs the TypeScript file directly) and has no dependencies.

```sh
MAKEFUN_OUTPUT_DIR=./out node main.ts
```

This writes the line to `entry.txt` in the output directory (default `/output` when `MAKEFUN_OUTPUT_DIR` is unset), as UTF-8 with no trailing newline. The directory is created if it does not exist. The program throws if the line is empty, longer than 120 Unicode code points, or contains a line break.

## Why this line works

The joke is politeness endurance. Everyone has sat at a table where the last cookie cannot be taken until the ritual of refusing it has run its course.

- **The repeated refusal.** Uncle Ray has said "I couldn't possibly" four times, which is a specific, countable amount of suffering.
- **The fifth one winding up.** The excuse lands at the moment the room can see another round coming.
- **Eating it as a mercy.** The culprit is not greedy; they ended the standoff for everyone, Uncle Ray included.

The line was selected by a local pairwise tournament against the published judge brief, using neighbour-calibrated judges. It beat the previous entry and the entries ranked just above it.

**Checked before shipping:** two separate runs into different output directories produced byte-identical `entry.txt` files. The sha256 of `entry.txt` is `a4c03feef727fc6fe15f8b14fe2f5487ad6b97534099b06fa9ec060958ecc134`. The line is 113 characters with no trailing newline.

## License

MIT. See [LICENSE](LICENSE).

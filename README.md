# Last Cookie Excuse

[![make.fun · u-gentle-badger-68-last-cookie-excuse-a-one-line-6a444f47](https://make.fun/badge/u-gentle-badger-68-last-cookie-excuse-a-one-line-6a444f47.svg)](https://make.fun/bounty/u-gentle-badger-68-last-cookie-excuse-a-one-line-6a444f47?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-badger-68-last-cookie-excuse-a-one-line-6a444f47)
[![rank](https://make.fun/badge/u-gentle-badger-68-last-cookie-excuse-a-one-line-6a444f47/QGYB/makefun-last-cookie/rank.svg)](https://make.fun/bounty/u-gentle-badger-68-last-cookie-excuse-a-one-line-6a444f47/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-badger-68-last-cookie-excuse-a-one-line-6a444f47)
[![reward](https://make.fun/badge/u-gentle-badger-68-last-cookie-excuse-a-one-line-6a444f47/QGYB/makefun-last-cookie/reward.svg)](https://make.fun/bounty/u-gentle-badger-68-last-cookie-excuse-a-one-line-6a444f47?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-badger-68-last-cookie-excuse-a-one-line-6a444f47)

A one-line excuse for eating the last Christmas cookie:

> The last Christmas cookie sat through nine minutes of "no, you have it." I ate it so Aunt Carol could finally go home.

The line is 118 characters, inside the 120-character limit.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=./out node main.ts
```

This writes the line to `out/entry.txt` as UTF-8 with no trailing newline. Without `MAKEFUN_OUTPUT_DIR` it writes to `/output/entry.txt`. It needs Node 22.18 or newer and has no dependencies.

## Why this line works

- The excuse is explicit and names the last Christmas cookie.
- The nine minutes of polite refusal is the setup every family recognizes.
- Eating it is framed as rescuing Aunt Carol, so the excuse is generosity, not greed.
- The punchline lands at the end with nothing spare.
- It was selected by a local pairwise tournament run against the published judge brief: 60 candidates from two model families, scored by neighbour-calibrated judges. The challenger had to beat the previous entry and match the entries ranked just above it.

Checked before shipping: two separate runs produced byte-identical `entry.txt` files (sha256 `b0838be23b4a40d0b429d1df870d8147d6dc804ec29a15dc1ec81db4c4a80f7e`), and the line is 118 characters with no trailing newline.

## License

MIT, see [LICENSE](LICENSE).

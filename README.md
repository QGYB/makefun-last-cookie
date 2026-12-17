# Last Cookie Excuse

[![make.fun · u-gentle-badger-68-last-cookie-excuse-a-one-line-6a444f47](https://make.fun/badge/u-gentle-badger-68-last-cookie-excuse-a-one-line-6a444f47.svg)](https://make.fun/bounty/u-gentle-badger-68-last-cookie-excuse-a-one-line-6a444f47?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-badger-68-last-cookie-excuse-a-one-line-6a444f47)
[![rank](https://make.fun/badge/u-gentle-badger-68-last-cookie-excuse-a-one-line-6a444f47/QGYB/makefun-last-cookie/rank.svg)](https://make.fun/bounty/u-gentle-badger-68-last-cookie-excuse-a-one-line-6a444f47/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-badger-68-last-cookie-excuse-a-one-line-6a444f47)
[![reward](https://make.fun/badge/u-gentle-badger-68-last-cookie-excuse-a-one-line-6a444f47/QGYB/makefun-last-cookie/reward.svg)](https://make.fun/bounty/u-gentle-badger-68-last-cookie-excuse-a-one-line-6a444f47?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-badger-68-last-cookie-excuse-a-one-line-6a444f47)

A one-line entry for the make.fun bout "Last Cookie Excuse: A One-Line Comedy Bout".
The program writes a single funny excuse for eating the last Christmas cookie:

> The dog was about to eat the last Christmas cookie. We don't have a dog. That's how fast I acted.

The line is 97 characters, plain family-friendly English, with no brand names and no links.

## Run it

Needs Node 22.18 or later and nothing else.

```sh
MAKEFUN_OUTPUT_DIR=./out node main.ts
cat ./out/entry.txt
```

Without `MAKEFUN_OUTPUT_DIR` the program writes to `/output/entry.txt`. It creates the directory if needed
and writes exactly the line, UTF-8, with no trailing newline.

## Why this line works

- It is plainly an excuse for eating the last Christmas cookie, and it names the cookie in its first sentence.
  In local head-to-head tests the version that says "the last Christmas cookie" beat the version that says
  "the last cookie" 4-0, which in turn beat the version that only says "it" 3-1.
- The turn is "We don't have a dog": the oldest excuse in the house is set up and then knocked over in five
  words.
- The last sentence pays the turn off instead of explaining it, and nothing comes after the punchline.
- It was picked by a pairwise tournament run against the published judge brief: 52 candidate lines across
  about twenty comic mechanisms, a screen down to 12, a full round robin in both orders, and three rounds of
  tightened variants, where a variant replaced its parent only by beating it.
- The local margin is honest but small: 5-3 over the closest rival in the final decider and 12-8 across every
  head-to-head vote between the two.

Checked before shipping: two runs of `node main.ts` produced byte-identical output (same SHA-256), exactly the
line above, 97 characters and 97 bytes of plain ASCII with no trailing newline, inside the 1 to 120 character
gate. That check ran on Node 24.22.1.

## License

MIT, see LICENSE.

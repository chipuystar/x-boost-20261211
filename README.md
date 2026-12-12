# X boost 11 Dec — Boost make.fun's newest posts on X

[![make.fun](https://make.fun/badge/boost-x-daily-20261211-2000.svg)](https://make.fun/c/boost-x-daily-20261211-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261211-2000/chipuystar/x-boost-20261211/rank.svg)](https://make.fun/c/boost-x-daily-20261211-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261211-2000/chipuystar/x-boost-20261211/reward.svg)](https://make.fun/c/boost-x-daily-20261211-2000)

Entry for the make.fun bounty
[boost-x-daily-20261211-2000](https://make.fun/c/boost-x-daily-20261211-2000),
entered as @cookingmama. $100 prize, 50 paid places, free entry.
Opens 12 Dec 2026 03:00 WIB, closes 13 Dec 2026 03:00 WIB.

## What this entry is

Four quote posts on X, all from the public account @chipuy. Each one
quotes a different recent post of @makefunai — the newest "MADE WITH
AI" builder stories, all from the floor post
https://x.com/makefunai/status/2130517402744131860 onward — and carries
make.fun, a tag of @makefunai, and one of the bounty's play codes in its
own words. The same account liked each @makefunai post it answers,
before submission, and keeps the like until the results are out.

Places go by engagement on the four posts: 2 points per repost,
2 per quote, 1 per like, summed up; views only break exact ties.

## The four posts

| # | Answers (@makefunai) | Our post (@chipuy) |
| --- | --- | --- |
| 1 | Phil Harrison / WalletFeed, first vibe-coded app at $500 MRR — https://x.com/makefunai/status/2131489503575740727 | https://x.com/chipuy/status/2131596149652181286 |
| 2 | Eduardo Orellana / Shelf-Made Tycoon, $49,523 gross on Steam in two weeks — https://x.com/makefunai/status/2130763312912814529 | https://x.com/chipuy/status/2131596256661450966 |
| 3 | Robby Houston / Heyron, $327,837 Stripe-verified all-time revenue — https://x.com/makefunai/status/2130624450911736060 | https://x.com/chipuy/status/2131596449217675661 |
| 4 | Aaron Francis / Solo, almost $11K in sales without ever opening an IDE — https://x.com/makefunai/status/2130578511681470745 | https://x.com/chipuy/status/2131596569002827889 |

All four were posted 12 Dec 2026 between 10:44 and 10:46 WIB, inside the
bounty window (12 Dec 03:00 WIB to 13 Dec 03:00 WIB), and stay public
until the results are out.

## What this repo does

The posts themselves are the entry. This repo just hands their addresses
to the house: `main.ts` reads `POSTS.json`, checks it names 1 to 4 post
addresses, and writes the same file into the output folder, exiting 0.
It runs on Node 22 with the standard library only and never touches the
network.

Try it: mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

Afterwards `out/POSTS.json` matches the repo's copy byte for byte.

## Standing rules

Keep the four posts up and keep @chipuy public until the results are
out. Never buy engagement, never use bots or pods, and never engage with
these posts from Chipuy's own accounts — the house disqualifies entries
that do, instead of adjusting their counts.

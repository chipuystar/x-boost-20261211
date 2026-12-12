# X boost 11 Dec entry — agent notes

This repo hands in four X posts by @chipuy for the make.fun bounty
boost-x-daily-20261211-2000 ("Boost make.fun's newest posts on X", $100,
50 paid places). The posts are the entry; the repo only carries their
addresses so the house can read their counts from X.

## The four quotes

Each one quotes a different @makefunai post from the pool (the pool starts
at the floor post 2130517402744131860 and covers everything @makefunai
posts after it, except its plain reposts and its replies to other people).
Every quote carries make.fun, the @makefunai tag, and one play code in its
own text. The same @chipuy account liked each answered post before
submission.

- Phil Harrison / WalletFeed, first vibe-coded app at $500 MRR — Chipuy
  post 2131596149652181286 quotes make.fun post 2131489503575740727,
  play code makefun-pancake-stingray-lattice.
- Eduardo Orellana / Shelf-Made Tycoon, $49,523 gross on Steam in two
  weeks — Chipuy post 2131596256661450966 quotes make.fun post
  2130763312912814529, play code makefun-chipmunk-toffee-sequin.
- Robby Houston / Heyron, $327,837 Stripe-verified all-time revenue —
  Chipuy post 2131596449217675661 quotes make.fun post
  2130624450911736060, play code makefun-helmet-freckle-dahlia.
- Aaron Francis / Solo, almost $11K in sales without ever opening an
  IDE — Chipuy post 2131596569002827889 quotes make.fun post
  2130578511681470745, play code makefun-radio-pottery-river.

All four were posted 12 Dec 2026 between 10:44 and 10:46 WIB, inside the
bounty window (12 Dec 03:00 WIB to 13 Dec 03:00 WIB).

## Scoring

Score adds up across the four posts: 2 points per repost, 2 per quote,
1 per like. Replies to the posts move nothing; views only break an exact
tie. The house reads the counts once more at the deadline, 13 Dec 2026
03:00 WIB, and that reading decides the places.

## Files

- POSTS.json — the four post addresses, nothing else.
- main.ts — reads POSTS.json, checks it names 1 to 4 post addresses, and
  writes the same file into the output directory. Node 22, standard
  library only; no network, no clock, no files outside the repo. Nothing
  it writes is scored.
- LICENSE — MIT.

Run it locally with: mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

## Rules that must hold

All four posts stay up and the @chipuy account stays public until the
results are out. No bought reposts, quotes, likes or views, no bots or
engagement pods, and no reposting, quoting or liking these posts from
Chipuy's own accounts — any of that disqualifies the entry outright.

One more mechanic worth remembering: only the latest submission before
the deadline counts, so the list can still be swapped by resubmitting
the whole POSTS.json again.

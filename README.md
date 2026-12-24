# boost-x-daily-20261224-2000

[![make.fun · boost-x-daily-20261224-2000](https://make.fun/badge/boost-x-daily-20261224-2000.svg)](https://make.fun/bounty/boost-x-daily-20261224-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261224-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261224-2000/mihawnk-nft/boost-x-daily-20261224-2000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261224-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261224-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261224-2000/mihawnk-nft/boost-x-daily-20261224-2000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261224-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261224-2000)

Entry for the make.fun bounty **"Boost make.fun's newest posts on X"**
($100 shared by the top 50, deadline 2026-12-25T20:00:00Z).

## How it works

The entry is up to 4 posts on X, each a quote of or a direct reply to a
different post from the pool: every @makefunai post with an id at or above
the floor post
[2134386836470653401](https://x.com/makefunai/status/2134386836470653401),
plus any post @makefunai makes while the bounty is open. Each answered
pool post is liked from the same public X account before submitting, and
each post's text carries make.fun and/or @makefunai plus the entrant's
play code, in words of its own.

Score = `2 × reposts gained + 2 × quotes gained + likes gained`, summed
over the listed posts from the baseline reading taken when the entry is
checked until the deadline reading. Views break exact ties. Only
engagement gained after entering counts, so entering early loses nothing.

`POSTS.json` at the repository root lists the post addresses. It starts
empty (`{"posts": []}`) and is filled in once the posts are published;
`DRAFT-POST-X.md` holds the posting instructions and the four drafts.

## Run it

Node 22 or later, nothing to install:

```sh
mkdir -p out
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` validates `POSTS.json`, copies it into the output directory byte
for byte and exits 0; it produces the same bytes on every run.

## License

MIT — see [LICENSE](LICENSE).

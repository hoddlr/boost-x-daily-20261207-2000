# boost-x-daily-20261207-2000

[![Bounty](https://make.fun/badge/boost-x-daily-20261207-2000.svg)](https://make.fun/bounty/boost-x-daily-20261207-2000)
[![Rank](https://make.fun/badge/boost-x-daily-20261207-2000/hoddlr/boost-x-daily-20261207-2000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261207-2000)
[![Reward](https://make.fun/badge/boost-x-daily-20261207-2000/hoddlr/boost-x-daily-20261207-2000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261207-2000)

Entry for the [make.fun](https://make.fun/bounty/boost-x-daily-20261207-2000) bounty
**boost-x-daily-20261207-2000**: boost make.fun's newest posts on X.

Up to four of our own posts on X, each quoting or directly replying to a
different one of [@makefunai](https://x.com/makefunai)'s newest posts, are
listed in `POSTS.json` at this repository's root.

## Run

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `POSTS.json` to `out/POSTS.json`, prints nothing on success,
and exits 0. It uses no network, no clock, and reads no file outside this
repository.

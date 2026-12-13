[![make.fun · Make the best fishing game](https://make.fun/badge/best-fishing-game-20261213-1200.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)
[![rank](https://make.fun/badge/best-fishing-game-20261213-1200/sensuals/tidemarket-fishing-01/rank.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)
[![reward](https://make.fun/badge/best-fishing-game-20261213-1200/sensuals/tidemarket-fishing-01/reward.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)

# Tidemarket — Twelve Casts, One Ledger

A fishing game on a bright market harbour pier. Each day is **12 casts**:
aim the arc, pick a depth (surface / midwater / bottom) and a bait, strike
when the fish bites, then **reel against the tension meter** — hold to gain
line, release on surges or the line snaps, and never let it go slack.

Every catch is weighed, priced and **counted in the catch ledger**. At day's
end the ledger shows what the day was worth, and the **dockside shop** sells
rod, line, lure and lamp upgrades that change tomorrow's strategy. Twelve
species from harbour sprat to the Harbour King; deep fish only bite on the
bottom, on the right bait.

Built for the make.fun
[Make the best fishing game](https://make.fun/bounty/best-fishing-game-20261213-1200)
bounty ($100, free entry).

## How to play

Open `game/index.html` in a desktop browser, or run `node serve.ts` and
open http://localhost:8080. No network, no build step.

- Mouse aim, click to cast; click / Space to strike
- Hold Space (or mouse) to reel, release on surges
- Keys 1-4 bait, W/S depth, A/D power; at day's end 1-4 buy, Enter next day

## Hand-in

`node main.ts` copies `game/` and `screenshots/` to `/output` and writes
`dossier.json` with the kit's vendored library. Locally:
`mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`.

## License

MIT. All art is drawn procedurally by the game's own code; no assets.

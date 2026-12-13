// Sim bot: plays whole days with a tension-aware reel policy and reports
// catch rate, snap rate and whether the shop economy stays solvent.
import { castLine, createWorld, nextDay, strike, tickWorld, buyUpgrade } from "../game/src/harbor-world.js";

function playDay(world) {
  let guard = 0, reel = true, react = 0;
  while (world.phase !== "dayend" && guard++ < 200000) {
    if (world.phase === "aim") {
      world.aimZone = world.castsLeft % 3;
      world.bait = [0, 1, 2, 3][world.castsLeft % 4];
      world.aimPower = 0.45 + (world.castsLeft % 5) * 0.11;
      castLine(world);
    } else if (world.phase === "bite") strike(world);
    else {
      // Human-ish bot: re-decides only every 0.25 s, greedy on tension.
      react -= 1 / 60;
      if (react <= 0) { react = 0.25; reel = !world.surging || world.tension < 82; }
      tickWorld(world, 1 / 60, { reel: world.phase === "reel" && reel });
    }
  }
  return world;
}

let caught = 0, lost = 0, snapped = 0, coins = 0, days = 0, solvent = 0;
for (let seed = 1; seed <= 200; seed++) {
  const world = createWorld(seed);
  for (let d = 0; d < 3; d++) {
    playDay(world);
    days++; coins += world.dayCoins;
    if (world.dayCoins >= 15) solvent++;
    buyUpgrade(world, seed % 4);
    nextDay(world);
  }
  caught += world.totals.caught; lost += world.totals.lost; snapped += world.totals.snapped;
}
const casts = days * 12;
console.log(JSON.stringify({
  days, casts, caught, catchRate: +(caught / casts).toFixed(3),
  lost, snapped, snapRate: +(snapped / casts).toFixed(3),
  avgDayCoins: +(coins / days).toFixed(1), solventDays: solvent,
}, null, 2));
if (caught / casts < 0.35 || caught / casts > 0.95) { console.error("catch rate out of band"); process.exit(1); }

// Harbor world: the whole fishing day as a pure simulation — cast, wait,
// strike, reel against tension, ledger the catch, shop at day's end.
import { makeRandom } from "./seeded-random.js";
import { BAITS, rollSpecies, weighCatch } from "./species-ledger.js";

export const CASTS_PER_DAY = 12;
export const UPGRADES = [
  { id: "rod", name: "Carbon rod", note: "+reel power, calmer tension", base: 90 },
  { id: "line", name: "Braided line", note: "snaps far less often", base: 70 },
  { id: "lure", name: "Polished lures", note: "rare fish bite more", base: 110 },
  { id: "lamp", name: "Boat lamp", note: "longer strike window", base: 55 },
];
const WEATHERS = ["flat calm", "harbour breeze", "cross current", "market chop"];

export function createWorld(seed = 1) {
  const rng = makeRandom(seed);
  const world = {
    rng, seed, day: 1, castsLeft: CASTS_PER_DAY, coins: 0, dayCoins: 0,
    target: 85, weather: WEATHERS[0], phase: "aim", time: 0,
    aimPower: 0.62, aimZone: 1, bait: 1, lureX: 0, lureY: 0, castT: 0,
    waitT: 0, biteT: 0, fish: null, tension: 0, distance: 0, slackT: 0,
    snapT: 0, surgeT: 0, surging: false, log: [], dayLog: [], lastCatch: null,
    message: "Aim with the mouse, click to cast. Keys 1-4 bait, W/S depth.",
    upgrades: { rod: 0, line: 0, lure: 0, lamp: 0 }, shopIndex: 0,
    totals: { caught: 0, lost: 0, snapped: 0, bestKg: 0 },
  };
  return world;
}

export function upgradePrice(world, upgrade) {
  return upgrade.base + world.upgrades[upgrade.id] * 25;
}

function startDay(world) {
  world.castsLeft = CASTS_PER_DAY;
  world.dayCoins = 0;
  world.dayLog = [];
  world.target = 85 + (world.day - 1) * 35;
  world.weather = world.rng.pick(WEATHERS);
  world.phase = "aim";
  world.message = `Day ${world.day}: ${world.weather}. Target ${world.target} coins in ${CASTS_PER_DAY} casts.`;
}

export function castLine(world) {
  if (world.phase !== "aim" || world.castsLeft <= 0) return false;
  world.castsLeft -= 1;
  world.phase = "flying";
  world.castT = 0;
  world.lureX = 330 + world.aimPower * 620;
  world.message = "Cast away — the lure sinks to the " + ["surface", "midwater", "bottom"][world.aimZone] + ".";
  return true;
}

function beginWait(world) {
  world.phase = "waiting";
  const bait = BAITS[world.bait];
  world.fish = rollSpecies(world.rng, world.aimZone, bait.id, world.upgrades.lure);
  world.waitT = world.rng.range(1.2, 3.4) * (world.weather === "flat calm" ? 0.8 : 1.1);
  world.message = "Waiting… shadows circle the " + bait.name.toLowerCase() + ".";
}

export function strike(world) {
  if (world.phase !== "bite") return false;
  world.phase = "reel";
  world.tension = 38;
  world.distance = 62 + world.aimPower * 30;
  world.slackT = 0; world.snapT = 0; world.surgeT = 0.8;
  world.message = `Hooked! A ${world.fish.name} — hold Space to reel, release on surges.`;
  return true;
}

function finishCast(world, text) {
  world.phase = world.castsLeft > 0 ? "aim" : "dayend";
  world.fish = null; world.tension = 0;
  world.message = text;
  if (world.phase === "dayend") {
    world.coins += world.dayCoins;
    world.message = `Day ${world.day} worth ${world.dayCoins} coins (target ${world.target}). Shop, then Enter.`;
  }
}

function landFish(world) {
  const caught = weighCatch(world.rng, world.fish);
  world.lastCatch = caught;
  world.log.unshift({ ...caught, day: world.day });
  world.dayLog.unshift(caught);
  world.dayCoins += caught.coins;
  world.totals.caught += 1;
  world.totals.bestKg = Math.max(world.totals.bestKg, caught.kg);
  world.phase = "caught";
  world.castT = 0;
  world.message = `Caught and counted: ${caught.name}, ${caught.kg} kg, +${caught.coins} coins.`;
}

export function tickWorld(world, dt, input = {}) {
  world.time += dt;
  if (world.phase === "flying") {
    world.castT += dt;
    if (world.castT >= 0.85) beginWait(world);
  } else if (world.phase === "waiting") {
    world.waitT -= dt;
    if (world.waitT <= 0) {
      world.phase = "bite";
      world.biteT = 0.85 + world.upgrades.lamp * 0.25;
      world.message = "BITE! Strike now — click or Space!";
    }
  } else if (world.phase === "bite") {
    world.biteT -= dt;
    if (world.biteT <= 0) { world.totals.lost += 1; finishCast(world, "Too slow — the fish spits the hook and is gone."); }
  } else if (world.phase === "reel") {
    const fight = world.fish.fight;
    world.surgeT -= dt;
    if (world.surgeT <= 0) { world.surging = !world.surging; world.surgeT = world.rng.range(0.7, 1.5); }
    if (input.reel) {
      world.distance -= dt * (11 + world.upgrades.rod * 3) / (0.65 + fight * 0.55) * (world.surging ? 0.3 : 1);
      world.tension += dt * (world.surging ? 58 * fight : 15 * fight) / (1 + world.upgrades.rod * 0.2);
      world.slackT = 0;
    } else {
      world.tension -= dt * 30;
      world.distance += dt * (world.surging ? 5 * fight : 1.2);
      world.slackT += dt;
    }
    world.tension = Math.max(0, Math.min(112, world.tension));
    if (world.tension >= 100) world.snapT += dt; else world.snapT = Math.max(0, world.snapT - dt);
    if (world.snapT > 0.45 + world.upgrades.line * 0.3) {
      world.totals.snapped += 1;
      finishCast(world, "SNAP! The line parts under full tension. Ease off on surges.");
    } else if (world.slackT > 2.6) {
      world.totals.lost += 1;
      finishCast(world, "Slack line — the fish shakes free and sounds.");
    } else if (world.distance <= 0) {
      landFish(world);
    }
  } else if (world.phase === "caught") {
    world.castT += dt;
    if (world.castT >= 1.6) finishCast(world, world.message);
  }
  return world;
}

export function buyUpgrade(world, index) {
  const upgrade = UPGRADES[index];
  if (!upgrade || world.phase !== "dayend") return false;
  const price = upgradePrice(world, upgrade);
  if (world.coins < price || world.upgrades[upgrade.id] >= 3) return false;
  world.coins -= price;
  world.upgrades[upgrade.id] += 1;
  world.message = `${upgrade.name} level ${world.upgrades[upgrade.id]} fitted for tomorrow.`;
  return true;
}

export function nextDay(world) {
  if (world.phase !== "dayend") return false;
  world.day += 1;
  startDay(world);
  return true;
}

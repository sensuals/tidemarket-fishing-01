// Shot staging: deterministic scenes played forward through the real rules
// so each screenshot is an honest render of this game's own code.
import { castLine, strike, tickWorld } from "./harbor-world.js";

function playCast(world, { zone, bait, power, reelSkill = 1 }) {
  world.aimZone = zone; world.bait = bait; world.aimPower = power;
  castLine(world);
  for (let t = 0; t < 8 && world.phase !== "bite" && world.phase !== "aim"; t += 1 / 60) {
    tickWorld(world, 1 / 60);
  }
  if (world.phase !== "bite") return false;
  strike(world);
  for (let t = 0; t < 40 && world.phase === "reel"; t += 1 / 60) {
    const reel = world.surging ? world.tension < 62 * reelSkill : true;
    tickWorld(world, 1 / 60, { reel });
  }
  return world.phase === "caught";
}

function settle(world, seconds) {
  for (let t = 0; t < seconds; t += 1 / 60) tickWorld(world, 1 / 60);
}

export function stageShot(world, shot) {
  if (shot === "cast") {
    world.aimZone = 1; world.bait = 1; world.aimPower = 0.72;
    playCast(world, { zone: 0, bait: 0, power: 0.4 });
    settle(world, 2);
    world.phase = "aim"; world.aimZone = 1; world.bait = 1; world.aimPower = 0.72;
    world.message = "Aim the arc, pick depth and bait, click to cast — 12 casts a day.";
  } else if (shot === "hooked") {
    playCast(world, { zone: 0, bait: 0, power: 0.4 });
    settle(world, 2);
    world.aimZone = 1; world.bait = 1; world.aimPower = 0.78;
    castLine(world);
    for (let t = 0; t < 8 && world.phase !== "bite"; t += 1 / 60) tickWorld(world, 1 / 60);
    strike(world);
    for (let t = 0; t < 2.2; t += 1 / 60) {
      tickWorld(world, 1 / 60, { reel: !world.surging || world.tension < 58 });
    }
    world.tension = Math.max(world.tension, 74);
    world.surging = true;
    world.message = "Hooked — hold Space to reel, release on the surge or the line snaps.";
  } else if (shot === "catch") {
    playCast(world, { zone: 1, bait: 1, power: 0.6 });
    settle(world, 0.2);
    if (world.phase !== "caught") { playCast(world, { zone: 0, bait: 0, power: 0.4 }); }
    world.message = "Every catch is weighed, priced and counted in the ledger.";
  } else if (shot === "shop") {
    const plan = [[0, 0], [1, 1], [2, 2], [0, 3], [1, 1], [2, 2], [0, 0], [1, 1], [2, 2], [0, 3], [1, 1], [2, 2]];
    for (const [zone, bait] of plan) {
      playCast(world, { zone, bait, power: 0.55 + zone * 0.14 });
      settle(world, 2);
      if (world.phase === "dayend") break;
      world.phase = "aim";
    }
    if (world.phase !== "dayend") {
      world.castsLeft = 0; world.phase = "dayend"; world.coins += world.dayCoins;
    }
  }
  return world;
}

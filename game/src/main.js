// Main: boot the harbour, wire mouse and keyboard to the world, run the
// fixed-step loop, and stage deterministic screenshots with ?shot=.
import { buyUpgrade, castLine, createWorld, nextDay, strike, tickWorld } from "./harbor-world.js";
import { renderHarbor, VIEW } from "./harbor-render.js";
import { stageShot } from "./shot-staging.js";

const canvas = document.getElementById("game");
const status = document.getElementById("status");
const ctx = canvas.getContext("2d");
canvas.width = VIEW.w;
canvas.height = VIEW.h;

const params = new URLSearchParams(location.search);
const seed = Number(params.get("seed") || 7);
const world = createWorld(seed);
const shot = params.get("shot");
if (shot) stageShot(world, shot);

let reelHeld = false;
let lastMessage = "";

function syncStatus() {
  if (world.message !== lastMessage) {
    lastMessage = world.message;
    status.textContent = world.message;
  }
}

function pointerAim(event) {
  const rect = canvas.getBoundingClientRect();
  const x = (event.clientX - rect.left) / rect.width * VIEW.w;
  const y = (event.clientY - rect.top) / rect.height * VIEW.h;
  world.aimPower = Math.max(0.08, Math.min(1, (x - 330) / 620));
  world.aimZone = y < 460 ? 0 : y < 585 ? 1 : 2;
}

canvas.addEventListener("pointermove", pointerAim);
canvas.addEventListener("pointerdown", (event) => {
  pointerAim(event);
  if (world.phase === "aim") castLine(world);
  else if (world.phase === "bite") strike(world);
  else if (world.phase === "reel") reelHeld = true;
});
addEventListener("pointerup", () => { reelHeld = false; });

addEventListener("keydown", (event) => {
  const key = event.key.toLowerCase();
  if (key === " ") {
    event.preventDefault();
    if (world.phase === "aim") castLine(world);
    else if (world.phase === "bite") strike(world);
    else reelHeld = true;
  } else if (key >= "1" && key <= "4") {
    const index = Number(key) - 1;
    if (world.phase === "dayend") buyUpgrade(world, index);
    else world.bait = index;
  } else if (key === "w") world.aimZone = Math.max(0, world.aimZone - 1);
  else if (key === "s") world.aimZone = Math.min(2, world.aimZone + 1);
  else if (key === "a") world.aimPower = Math.max(0.08, world.aimPower - 0.06);
  else if (key === "d") world.aimPower = Math.min(1, world.aimPower + 0.06);
  else if (key === "enter") nextDay(world);
  else if (key === "b" && world.phase === "aim") world.message = "The shop opens at day's end, after 12 casts.";
  else if (key === "l") world.message = `Ledger: ${world.totals.caught} caught, best ${world.totals.bestKg} kg.`;
});
addEventListener("keyup", (event) => {
  if (event.key === " ") reelHeld = false;
});

let last = performance.now();
let accumulator = 0;
function frame(now) {
  accumulator += Math.min(0.1, (now - last) / 1000);
  last = now;
  while (accumulator >= 1 / 60) {
    if (!shot) tickWorld(world, 1 / 60, { reel: reelHeld });
    accumulator -= 1 / 60;
  }
  renderHarbor(ctx, world);
  syncStatus();
  if (shot) window.__shotReady = true;
  requestAnimationFrame(frame);
}
renderHarbor(ctx, world);
syncStatus();
if (shot) window.__shotReady = true;
requestAnimationFrame(frame);

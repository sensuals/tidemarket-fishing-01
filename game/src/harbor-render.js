// Harbor render: bright midday market harbour — turquoise water, red crane,
// white boats, a pier angler, and panels that keep the ledger in frame.
import { BAITS, SPECIES } from "./species-ledger.js";
import { UPGRADES, upgradePrice } from "./harbor-world.js";

export const VIEW = { w: 1280, h: 720, waterY: 302, pierX: 292 };
const INK = "#07303e";

function rr(ctx, x, y, w, h, r) {
  ctx.beginPath(); ctx.roundRect(x, y, w, h, r);
}
function panel(ctx, x, y, w, h, fill = "rgba(255,252,240,0.94)") {
  ctx.fillStyle = fill; rr(ctx, x, y, w, h, 14); ctx.fill();
  ctx.strokeStyle = "rgba(7,48,62,0.35)"; ctx.lineWidth = 2; ctx.stroke();
}
function text(ctx, s, x, y, size, color = INK, weight = 700, align = "left") {
  ctx.fillStyle = color; ctx.font = `${weight} ${size}px system-ui, sans-serif`;
  ctx.textAlign = align; ctx.fillText(s, x, y);
}

export function drawFish(ctx, x, y, len, hue, flip = 1, alpha = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(flip, 1); ctx.globalAlpha = alpha;
  ctx.fillStyle = hue;
  ctx.beginPath(); ctx.ellipse(0, 0, len / 2, len / 5.2, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-len / 2, 0); ctx.lineTo(-len * 0.78, -len / 4);
  ctx.lineTo(-len * 0.78, len / 4); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-len * 0.05, -len / 6); ctx.lineTo(len * 0.16, -len / 3);
  ctx.lineTo(len * 0.3, -len / 7); ctx.closePath(); ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,0.55)";
  ctx.beginPath(); ctx.ellipse(len * 0.08, len / 9, len / 3.2, len / 9, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(len * 0.34, -len / 16, Math.max(3, len / 26), 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = "rgba(7,48,62,0.5)"; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(len * 0.2, 0, len / 6, -1.1, 1.1); ctx.stroke();
  ctx.restore();
}

function drawHarbor(ctx, world) {
  const sky = ctx.createLinearGradient(0, 0, 0, VIEW.waterY);
  sky.addColorStop(0, "#aee7f5"); sky.addColorStop(1, "#e8fbff");
  ctx.fillStyle = sky; ctx.fillRect(0, 0, VIEW.w, VIEW.waterY);
  ctx.fillStyle = "#fff3b0"; ctx.beginPath(); ctx.arc(1130, 74, 42, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,0.9)";
  for (const [x, y, s] of [[180, 70, 46], [560, 52, 36], [880, 96, 30]]) {
    ctx.beginPath(); ctx.ellipse(x, y, s * 1.7, s * 0.55, 0, 0, Math.PI * 2); ctx.fill();
  }
  // Far quay, warehouses and the red market crane.
  ctx.fillStyle = "#f4e3c2"; ctx.fillRect(430, 196, 850, 106);
  for (let i = 0; i < 6; i++) {
    ctx.fillStyle = ["#e8836b", "#f2b879", "#7fc8bc", "#e8836b", "#f2b879", "#7fc8bc"][i];
    ctx.fillRect(460 + i * 138, 150 + (i % 2) * 22, 112, 62);
    ctx.fillStyle = "#8a4b3a"; ctx.beginPath();
    ctx.moveTo(452 + i * 138, 152 + (i % 2) * 22); ctx.lineTo(516 + i * 138, 122 + (i % 2) * 22);
    ctx.lineTo(580 + i * 138, 152 + (i % 2) * 22); ctx.closePath(); ctx.fill();
  }
  ctx.strokeStyle = "#c63d2d"; ctx.lineWidth = 13; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(1018, 302); ctx.lineTo(1018, 92); ctx.lineTo(742, 92); ctx.stroke();
  ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(1018, 92); ctx.lineTo(880, 302); ctx.stroke();
  ctx.strokeStyle = "#5b3a2e"; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(790, 92); ctx.lineTo(790, 176); ctx.stroke();
  ctx.fillStyle = "#8a5a3b"; ctx.fillRect(758, 176, 64, 42);
  text(ctx, "FISH MARKET", 646, 246, 30, "#8a4b3a", 900, "center");
  // White boats bobbing on the waterline.
  for (const [x, s, c] of [[520, 1, "#ffffff"], [852, 0.8, "#ffe9ec"]]) {
    const bob = Math.sin(world.time * 1.4 + x) * 4;
    ctx.fillStyle = c; ctx.beginPath();
    ctx.moveTo(x - 74 * s, 300 + bob); ctx.lineTo(x + 74 * s, 300 + bob);
    ctx.lineTo(x + 48 * s, 330 + bob); ctx.lineTo(x - 48 * s, 330 + bob); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#c63d2d"; ctx.fillRect(x - 74 * s, 294 + bob, 148 * s, 9);
    ctx.strokeStyle = "#5b3a2e"; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(x, 298 + bob); ctx.lineTo(x, 218 * s + bob + 60); ctx.stroke();
    ctx.fillStyle = "#ffffff"; ctx.beginPath();
    ctx.moveTo(x + 4, 232 + bob); ctx.lineTo(x + 4, 292 + bob); ctx.lineTo(x + 52 * s, 292 + bob);
    ctx.closePath(); ctx.fill();
  }
}

function drawWater(ctx, world) {
  const water = ctx.createLinearGradient(0, VIEW.waterY, 0, VIEW.h);
  water.addColorStop(0, "#22b8cf"); water.addColorStop(0.45, "#0e7f9e"); water.addColorStop(1, "#075a7d");
  ctx.fillStyle = water; ctx.fillRect(0, VIEW.waterY, VIEW.w, VIEW.h - VIEW.waterY);
  ctx.strokeStyle = "rgba(255,255,255,0.5)"; ctx.lineWidth = 3;
  for (let row = 0; row < 7; row++) {
    ctx.beginPath();
    for (let x = 0; x <= VIEW.w; x += 32) {
      const y = 330 + row * 56 + Math.sin(x / 70 + world.time * 2 + row) * 5;
      x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }
    ctx.globalAlpha = 0.55 - row * 0.06; ctx.stroke(); ctx.globalAlpha = 1;
  }
  // Depth zone bands the player fishes.
  for (const [y, label] of [[392, "SURFACE"], [512, "MIDWATER"], [640, "BOTTOM"]]) {
    ctx.strokeStyle = "rgba(255,255,255,0.28)"; ctx.setLineDash([8, 10]);
    ctx.beginPath(); ctx.moveTo(306, y); ctx.lineTo(968, y); ctx.stroke(); ctx.setLineDash([]);
    text(ctx, label, 316, y - 8, 15, "rgba(255,255,255,0.85)", 800);
  }
  // Shadow fish drifting under the surface.
  const shadows = [[470, 430, 92], [700, 560, 130], [880, 452, 76], [600, 648, 150], [910, 628, 104]];
  shadows.forEach(([x, y, len], i) => {
    const drift = Math.sin(world.time * 0.5 + i * 2.1) * 34;
    drawFish(ctx, x + drift, y, len, "#06455e", i % 2 ? -1 : 1, 0.42);
  });
}

function drawPierAngler(ctx, world) {
  ctx.fillStyle = "#9c6b45"; ctx.fillRect(0, 356, VIEW.pierX, 26);
  ctx.fillStyle = "#7d5434";
  for (let x = 8; x < VIEW.pierX; x += 42) ctx.fillRect(x, 356, 7, 26);
  for (const x of [36, 150, 262]) ctx.fillRect(x, 382, 18, 190);
  // Market crates and a bucket of the day's catch.
  ctx.fillStyle = "#c98d54"; ctx.fillRect(24, 306, 74, 50); ctx.fillRect(104, 318, 62, 38);
  ctx.strokeStyle = "#8a5a3b"; ctx.lineWidth = 4; ctx.strokeRect(24, 306, 74, 50);
  ctx.fillStyle = "#546e7a"; ctx.beginPath();
  ctx.moveTo(196, 316); ctx.lineTo(248, 316); ctx.lineTo(240, 356); ctx.lineTo(204, 356); ctx.closePath(); ctx.fill();
  if (world.dayLog[0]) drawFish(ctx, 222, 312, 58, world.dayLog[0].hue, 1);
  // Angler: yellow coat, red cap, rod bent toward the water.
  const ax = 238, ay = 356;
  ctx.strokeStyle = "#263238"; ctx.lineWidth = 11; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(ax, ay - 62); ctx.lineTo(ax - 14, ay); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(ax, ay - 62); ctx.lineTo(ax + 20, ay); ctx.stroke();
  ctx.fillStyle = "#ffc928"; rr(ctx, ax - 24, ay - 132, 50, 76, 16); ctx.fill();
  ctx.fillStyle = "#f2b183"; ctx.beginPath(); ctx.arc(ax + 2, ay - 152, 21, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#c63d2d"; ctx.beginPath(); ctx.arc(ax + 2, ay - 158, 22, Math.PI, 0); ctx.fill();
  ctx.fillRect(ax + 2, ay - 162, 34, 8);
  const bend = world.phase === "reel" ? world.tension / 100 * 34 : 8;
  ctx.strokeStyle = "#37474f"; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(ax + 14, ay - 104);
  ctx.quadraticCurveTo(ax + 96, ay - 168 - bend, ax + 176, ay - 138 + bend); ctx.stroke();
  ctx.strokeStyle = "#f2b183"; ctx.lineWidth = 10;
  ctx.beginPath(); ctx.moveTo(ax + 16, ay - 112); ctx.lineTo(ax + 52, ay - 126); ctx.stroke();
  return { x: ax + 176, y: ay - 138 + bend };
}

function lurePoint(world) {
  const zoneY = [408, 528, 648][world.aimZone];
  if (world.phase === "flying") {
    const t = Math.min(1, world.castT / 0.85);
    return { x: 414 + (world.lureX - 414) * t, y: 218 + (zoneY - 218) * t - Math.sin(t * Math.PI) * 130 };
  }
  if (world.phase === "reel") {
    const t = world.distance / 92;
    return { x: 430 + t * 470, y: 470 - Math.sin(world.time * 3.2) * 58 - (1 - t) * 90 };
  }
  if (world.phase === "caught") return { x: 470, y: 300 };
  return { x: world.lureX || 700, y: zoneY + Math.sin(world.time * 2) * 6 };
}

function drawLineAndFish(ctx, world, tip) {
  if (world.phase === "aim" || world.phase === "dayend") {
    // Dotted aim arc shows exactly where the cast will land.
    ctx.strokeStyle = "rgba(7,48,62,0.75)"; ctx.lineWidth = 4; ctx.setLineDash([3, 12]);
    ctx.beginPath(); ctx.moveTo(tip.x, tip.y);
    const landX = 330 + world.aimPower * 620;
    ctx.quadraticCurveTo((tip.x + landX) / 2, 60, landX, [408, 528, 648][world.aimZone]); ctx.stroke();
    ctx.setLineDash([]);
    ctx.strokeStyle = "#c63d2d"; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(landX, [408, 528, 648][world.aimZone], 20, 0, Math.PI * 2); ctx.stroke();
    return;
  }
  const p = lurePoint(world);
  // The line is the entry's proof: white halo under a dark core, rod to fish.
  for (const [style, width] of [["rgba(255,255,255,0.9)", 9], [world.tension > 82 ? "#e53935" : "#07303e", 5]]) {
    ctx.strokeStyle = style; ctx.lineWidth = width; ctx.setLineDash([]);
    ctx.beginPath(); ctx.moveTo(tip.x, tip.y);
    ctx.quadraticCurveTo((tip.x + p.x) / 2, Math.min(tip.y, p.y) - 30, p.x, p.y); ctx.stroke();
  }
  if (world.phase === "reel" && world.fish) {
    const len = 120 + world.fish.fight * 90;
    drawFish(ctx, p.x, p.y, len, world.fish.hue, -1);
    ctx.fillStyle = "rgba(255,255,255,0.85)";
    for (let i = 0; i < 9; i++) {
      ctx.beginPath(); ctx.arc(p.x - 70 + i * 18, 316 + Math.sin(world.time * 9 + i) * 8, 7, 0, Math.PI * 2); ctx.fill();
    }
    panel(ctx, p.x - 190, p.y - 128, 380, 56);
    text(ctx, `${world.fish.name.toUpperCase()} ON THE LINE`, p.x, p.y - 92, 25, INK, 900, "center");
  } else if (world.phase === "caught" && world.lastCatch) {
    drawFish(ctx, p.x + 70, p.y + 16, 190, world.lastCatch.hue, -1);
  } else {
    ctx.fillStyle = "#e53935"; ctx.beginPath(); ctx.arc(p.x, p.y, 10, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(p.x, p.y - 5, 10, Math.PI, 0); ctx.fill();
    if ((world.phase === "waiting" || world.phase === "bite") && world.fish) {
      const near = world.phase === "bite" ? 46 : 120;
      drawFish(ctx, p.x + near, p.y + 26, 110 + world.fish.fight * 60, world.fish.hue, -1, 0.9);
    }
    if (world.phase === "bite") {
      text(ctx, "BITE!", p.x, p.y - 52, 54, "#e53935", 900, "center");
    }
  }
}

function drawHud(ctx, world) {
  panel(ctx, 18, 16, 760, 64);
  text(ctx, "TIDEMARKET", 38, 58, 34, INK, 900);
  text(ctx, `DAY ${world.day}   CASTS ${world.castsLeft}/12   TARGET ${world.target}`, 300, 44, 21);
  text(ctx, `DAY WORTH ${world.dayCoins} coins   PURSE ${world.coins}`, 300, 70, 21, "#b26a00");
  // Bait + depth selectors.
  BAITS.forEach((bait, i) => {
    const x = 18 + i * 148;
    panel(ctx, x, 652, 138, 52, i === world.bait ? "#ffe082" : "rgba(255,252,240,0.9)");
    text(ctx, `${bait.key} ${bait.name}`, x + 12, 676, 17);
    text(ctx, bait.note, x + 12, 696, 14, "#546e7a", 600);
  });
  panel(ctx, 624, 652, 330, 52);
  text(ctx, `DEPTH ${["SURFACE", "MIDWATER", "BOTTOM"][world.aimZone]}  (W/S)`, 640, 686, 20);
  if (world.phase === "reel") {
    panel(ctx, 330, 146, 470, 76);
    text(ctx, world.surging ? "TENSION — SURGE! RELEASE" : "TENSION — HOLD SPACE TO REEL", 350, 174, 21,
      world.surging ? "#c62828" : INK, 900);
    ctx.fillStyle = "#cfd8dc"; rr(ctx, 350, 186, 430, 22, 10); ctx.fill();
    ctx.fillStyle = world.tension > 82 ? "#e53935" : world.tension > 55 ? "#fb8c00" : "#43a047";
    rr(ctx, 350, 186, Math.min(430, world.tension * 4.3), 22, 10); ctx.fill();
  }
  panel(ctx, 18, 92, 700, 44, "rgba(7,48,62,0.88)");
  text(ctx, world.message, 36, 121, 20, "#ffffff", 700);
}

function drawLedger(ctx, world) {
  panel(ctx, 982, 16, 280, 688);
  text(ctx, "CATCH LEDGER", 1004, 52, 27, INK, 900);
  text(ctx, `today ${world.dayLog.length} fish · ${world.dayCoins} coins`, 1004, 80, 18, "#546e7a", 700);
  ctx.strokeStyle = "#b0bec5"; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(1004, 94); ctx.lineTo(1240, 94); ctx.stroke();
  const rows = world.log.slice(0, 11);
  if (!rows.length) text(ctx, "No catch counted yet.", 1004, 130, 19, "#546e7a", 600);
  rows.forEach((row, i) => {
    const y = 128 + i * 46;
    drawFish(ctx, 1032, y - 7, 44, row.hue, 1);
    text(ctx, row.name, 1064, y, 16);
    text(ctx, `${row.kg} kg · ${row.rarity}`, 1064, y + 20, 15, "#546e7a", 600);
    text(ctx, `+${row.coins}`, 1240, y, 20, "#b26a00", 900, "right");
  });
  // Species guide fills the ledger and teaches depth + bait at a glance.
  const guideY = 128 + Math.max(rows.length, 1) * 46 + 18;
  if (guideY < 560) {
    text(ctx, "SPECIES GUIDE", 1004, guideY, 19, INK, 900);
    SPECIES.slice(0, 7).forEach((s, i) => {
      const gy = guideY + 30 + i * 34;
      drawFish(ctx, 1026, gy - 6, 38, s.hue, 1);
      text(ctx, s.name, 1056, gy, 15);
      text(ctx, ["surf", "mid", "deep"][s.zone], 1240, gy, 14, "#546e7a", 700, "right");
    });
  }
  const y = 646;
  ctx.beginPath(); ctx.moveTo(1004, y - 24); ctx.lineTo(1240, y - 24); ctx.stroke();
  text(ctx, `caught ${world.totals.caught} · lost ${world.totals.lost} · snapped ${world.totals.snapped}`, 1004, y + 4, 16);
  text(ctx, `best fish ${world.totals.bestKg} kg · ${world.weather}`, 1004, y + 28, 16, "#546e7a", 600);
}

function drawCatchCard(ctx, world) {
  if (world.phase !== "caught" || !world.lastCatch) return;
  const c = world.lastCatch;
  panel(ctx, 330, 196, 520, 250, "rgba(255,248,225,0.97)");
  text(ctx, "CATCH COUNTED IN THE LEDGER", 590, 242, 24, "#b26a00", 900, "center");
  drawFish(ctx, 590, 316, 250, c.hue, 1);
  text(ctx, c.name, 590, 392, 38, INK, 900, "center");
  text(ctx, `${c.kg} kg · ${c.rarity} · +${c.coins} coins · day worth ${world.dayCoins}`, 590, 428, 23, INK, 800, "center");
}

function drawDayEndShop(ctx, world) {
  if (world.phase !== "dayend") return;
  panel(ctx, 250, 150, 700, 470, "rgba(255,252,240,0.97)");
  const best = [...world.dayLog].sort((a, b) => b.coins - a.coins)[0];
  text(ctx, `DAY ${world.day} AT THE MARKET`, 600, 202, 38, INK, 900, "center");
  text(ctx, `${world.dayLog.length} fish counted · day worth ${world.dayCoins} coins · target ${world.target} ${world.dayCoins >= world.target ? "BEATEN" : "missed"}`,
    600, 240, 23, "#b26a00", 800, "center");
  if (best) text(ctx, `best catch: ${best.name}, ${best.kg} kg, ${best.coins} coins`, 600, 272, 21, INK, 700, "center");
  text(ctx, `DOCKSIDE SHOP — purse ${world.coins} coins (1-4 buy, Enter next day)`, 600, 316, 20, INK, 900, "center");
  UPGRADES.forEach((upgrade, i) => {
    const x = 282 + (i % 2) * 336, y = 340 + Math.floor(i / 2) * 118;
    panel(ctx, x, y, 316, 100, "#e0f2f1");
    text(ctx, `${i + 1} ${upgrade.name}  Lv${world.upgrades[upgrade.id]}`, x + 18, y + 34, 21);
    text(ctx, upgrade.note, x + 18, y + 62, 16, "#546e7a", 600);
    text(ctx, world.upgrades[upgrade.id] >= 3 ? "MAX" : `${upgradePrice(world, upgrade)} coins`,
      x + 298, y + 86, 20, "#b26a00", 900, "right");
  });
}

export function renderHarbor(ctx, world) {
  ctx.clearRect(0, 0, VIEW.w, VIEW.h);
  drawHarbor(ctx, world);
  drawWater(ctx, world);
  const tip = drawPierAngler(ctx, world);
  drawLineAndFish(ctx, world, tip);
  drawHud(ctx, world);
  drawLedger(ctx, world);
  drawCatchCard(ctx, world);
  drawDayEndShop(ctx, world);
}

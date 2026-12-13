// The species ledger: twelve harbour fish by depth zone, rarity, weight
// and market value. Deep species only bite on the bottom, on real bait.
export const ZONES = ["surface", "midwater", "bottom"];

export const BAITS = [
  { id: "crumb", name: "Bread crumb", key: "1", note: "surface nibblers" },
  { id: "shrimp", name: "Shrimp", key: "2", note: "midwater hunters" },
  { id: "squid", name: "Squid strip", key: "3", note: "bottom weight" },
  { id: "brass", name: "Brass lure", key: "4", note: "rare flash" },
];

export const SPECIES = [
  { name: "Harbour Sprat", zone: 0, rarity: "common", kg: [0.1, 0.4], coins: 2, fight: 0.25, hue: "#cfd8dc", bait: "crumb" },
  { name: "Pier Mullet", zone: 0, rarity: "common", kg: [0.4, 1.1], coins: 4, fight: 0.35, hue: "#90a4ae", bait: "crumb" },
  { name: "Market Mackerel", zone: 0, rarity: "uncommon", kg: [0.5, 1.4], coins: 7, fight: 0.55, hue: "#4db6ac", bait: "brass" },
  { name: "Silver Garfish", zone: 0, rarity: "rare", kg: [0.6, 1.6], coins: 14, fight: 0.7, hue: "#b2ebf2", bait: "brass" },
  { name: "Crate Bream", zone: 1, rarity: "common", kg: [0.6, 1.8], coins: 6, fight: 0.45, hue: "#ffb74d", bait: "shrimp" },
  { name: "Tide Perch", zone: 1, rarity: "uncommon", kg: [0.8, 2.4], coins: 10, fight: 0.6, hue: "#81c784", bait: "shrimp" },
  { name: "Red Crane Snapper", zone: 1, rarity: "rare", kg: [1.5, 4.2], coins: 22, fight: 0.85, hue: "#e57373", bait: "shrimp" },
  { name: "Ledger Trout", zone: 1, rarity: "epic", kg: [2.0, 5.0], coins: 38, fight: 1.0, hue: "#ba68c8", bait: "brass" },
  { name: "Mud Sole", zone: 2, rarity: "common", kg: [0.5, 1.6], coins: 8, fight: 0.4, hue: "#a1887f", bait: "squid" },
  { name: "Anchor Eel", zone: 2, rarity: "uncommon", kg: [1.2, 3.6], coins: 16, fight: 0.8, hue: "#7986cb", bait: "squid" },
  { name: "Brass Bell Cod", zone: 2, rarity: "rare", kg: [2.5, 7.0], coins: 34, fight: 1.05, hue: "#ffd54f", bait: "squid" },
  { name: "The Harbour King", zone: 2, rarity: "legendary", kg: [6.0, 12.0], coins: 90, fight: 1.35, hue: "#ff8a65", bait: "brass" },
];

const RARITY_WEIGHT = { common: 46, uncommon: 26, rare: 13, epic: 5, legendary: 2 };

export function rollSpecies(rng, zone, baitId, lureLevel) {
  const pool = SPECIES.filter((s) => s.zone === zone);
  let total = 0;
  const weights = pool.map((s) => {
    let w = RARITY_WEIGHT[s.rarity];
    if (s.bait === baitId) w *= 2.4;
    if (s.rarity !== "common") w *= 1 + lureLevel * 0.35;
    total += w;
    return w;
  });
  let roll = rng.next() * total;
  for (let i = 0; i < pool.length; i++) {
    roll -= weights[i];
    if (roll <= 0) return pool[i];
  }
  return pool[pool.length - 1];
}

export function weighCatch(rng, species) {
  const kg = Math.round(rng.range(species.kg[0], species.kg[1]) * 10) / 10;
  const mid = (species.kg[0] + species.kg[1]) / 2;
  const coins = Math.max(1, Math.round(species.coins * (0.6 + (kg / mid) * 0.55)));
  return { name: species.name, rarity: species.rarity, kg, coins, hue: species.hue };
}

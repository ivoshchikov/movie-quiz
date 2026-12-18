// Aggregate only, reproduced by docs/seo/classic-snapshot.sql. Never used to enable Play.
export const sampleDate = "18 Dec 2026";
export const classicSnapshot = [
  {name: "Actors", bank: 500, tried: 457, hits: 917, attempts: 1352, qualified: 1, belowHalf: 0},
  {name: "Actresses", bank: 500, tried: 381, hits: 338, attempts: 706, qualified: 0, belowHalf: 0},
  {name: "All movies", bank: 100, tried: 100, hits: 990, attempts: 1384, qualified: 90, belowHalf: 13},
  {name: "TV series", bank: 73, tried: 73, hits: 818, attempts: 1039, qualified: 71, belowHalf: 5},
];
export const rate = (row: typeof classicSnapshot[number]) => (100 * row.hits / row.attempts).toFixed(1) + "%";
export const formatCount = (n: number) => n.toLocaleString("en-US");

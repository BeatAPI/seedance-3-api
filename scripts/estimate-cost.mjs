/**
 * Zero-key BeatAPI cost estimator for Seedance 3 (live baseline: seedance-2.5).
 */
export const PRICING = [
  {
    "tier": "480p (seedance-2.5)",
    "rate": 0.0968,
    "note": "$0.7745 per 8s clip (no video ref)"
  },
  {
    "tier": "720p (seedance-2.5)",
    "rate": 0.1954,
    "note": "$1.5633 per 8s clip (no video ref)"
  },
  {
    "tier": "480p (seedance-2.5-flash)",
    "rate": 0.0597,
    "note": "$0.4777 per 8s clip (fast tier)"
  },
  {
    "tier": "720p (seedance-2.5-flash)",
    "rate": 0.1284,
    "note": "$1.0273 per 8s clip (fast tier)"
  }
];

export function estimateCost(tierIndex = 0, units = 8) {
  const row = PRICING[tierIndex] ?? PRICING[0];
  return {
    tier: row.tier,
    unit: "second",
    units,
    rateUsd: row.rate,
    totalUsd: Number((row.rate * units).toFixed(4)),
  };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const units = Number(process.argv[2] || 8);
  console.table(PRICING.map((_, i) => estimateCost(i, units)));
}

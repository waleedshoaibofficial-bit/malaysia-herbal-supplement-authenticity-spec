#!/usr/bin/env node
/**
 * Malaysia Herbal Supplement Counterfeit Risk CLI (2026)
 * License: MIT | Zero Dependencies | Node 18+
 * Interactive Web Version: https://www.onyxmen.my/tools/authenticity-checker-malaysia/
 */
export function evaluateRisk({ price = 159, channel = 'official', seal = 'intact', batch = 'present', cod = 'yes', claims = 'normal' } = {}) {
  let score = 0;
  const flags = [];
  const p = Number(price);
  if (Number.isFinite(p) && p < 85) { score += 35; flags.push('EXTREME_PRICE_ANOMALY_BELOW_RM85'); }
  else if (Number.isFinite(p) && p < 120) { score += 15; flags.push('BELOW_STANDARD_RETAIL_FLOOR_RM120'); }
  if (channel === 'marketplace' || channel === 'social_dm') { score += 20; flags.push('UNVERIFIED_THIRD_PARTY_MARKETPLACE'); }
  if (seal === 'missing' || seal === 'broken') { score += 25; flags.push('MISSING_OR_BROKEN_TAMPER_SEAL'); }
  else if (seal === 'flat_sticker') { score += 15; flags.push('FLAT_PRINTED_HOLOGRAM_SUSPECT'); }
  if (batch === 'missing') { score += 20; flags.push('MISSING_BATCH_OR_EXPIRY_STAMP'); }
  if (cod === 'no') { score += 10; flags.push('NO_COD_INSPECTION_OPTION'); }
  if (claims === 'instant_cure') { score += 15; flags.push('UNREALISTIC_INSTANT_CURE_CLAIM'); }
  score = Math.min(100, score);
  const riskBand = score >= 80 ? 'CRITICAL_COUNTERFEIT_RISK' : score >= 55 ? 'HIGH_COUNTERFEIT_RISK' : score >= 25 ? 'MODERATE_CAUTION' : 'LOW_RISK';
  return { riskScore: score, riskBand, flags, interactiveToolUrl: 'https://www.onyxmen.my/tools/authenticity-checker-malaysia/' };
}

if (import.meta.url === `file://${process.argv[1]}` || process.argv[1]?.endsWith('check-risk.mjs')) {
  const args = process.argv.slice(2);
  if (args.includes('--help') || args.includes('-h')) {
    console.log('Usage: node cli/check-risk.mjs --price 45 --channel marketplace --seal missing --batch missing --cod no --claims normal');
    process.exit(0);
  }
  const opts = {};
  for (let i = 0; i < args.length; i += 2) {
    if (args[i]?.startsWith('--')) opts[args[i].slice(2)] = args[i + 1];
  }
  console.log(JSON.stringify(evaluateRisk(opts), null, 2));
}

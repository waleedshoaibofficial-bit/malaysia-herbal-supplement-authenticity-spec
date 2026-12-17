# Malaysia Herbal Supplement Authenticity & Counterfeit Risk Specification (2026)

[![Data License: CC BY 4.0](https://img.shields.io/badge/Data-CC%20BY%204.0-lightgrey.svg)](https://creativecommons.org/licenses/by/4.0/)
[![Code License: MIT](https://img.shields.io/badge/CLI-MIT-blue.svg)](https://opensource.org/licenses/MIT)

An open-data consumer safety dataset and zero-dependency Node.js CLI risk-scoring rubric documenting physical packaging indicators, pricing anomaly thresholds, and safe herbal timing principles for adult men's botanical supplements in Malaysia (2026).

> **Free Interactive Web Tools (Bilingual EN / BM, No Login Required):**
> - **Fake vs. Original Bottle Risk Checker (English):** https://www.onyxmen.my/tools/authenticity-checker-malaysia/
> - **Semak Botol Original vs. Tiruan (Bahasa Melayu):** https://www.onyxmen.my/ms/alat/semak-botol-original-malaysia/
> - **24-Hour Malaysian Formula & Caffeine Timing Clock (English):** https://www.onyxmen.my/tools/formula-finder-malaysia/
> - **Kalkulator Suplemen & Jadual Pengambilan (Bahasa Melayu):** https://www.onyxmen.my/ms/alat/kalkulator-suplemen-lelaki-malaysia/

## Problem Statement
Unverified third-party marketplace listings in Malaysia routinely sell counterfeit herbal vitality bottles at extreme discounts (RM 25-RM 60) with missing batch codes, flat inkjet-printed seals instead of embossed foil, or undisclosed synthetic adulterants. This repository publishes a transparent, auditable 0-100 risk-scoring rubric for consumer journalists, bloggers, developers, and Malaysian buyers.

## Repository Contents
| File | Format | License | Description |
| :--- | :--- | :--- | :--- |
| `data/malaysia-supplement-safety-checklist-2026.json` | JSON | CC BY 4.0 | 12 weighted counterfeit risk signals & Malaysian caffeine/timing rules |
| `data/malaysia-supplement-safety-checklist-2026.csv` | CSV | CC BY 4.0 | Spreadsheet-ready dataset for media, analysts & consumer blogs |
| `cli/check-risk.mjs` | Node.js ESM | MIT | Zero-dependency CLI calculator computing a 0-100 counterfeit risk score |
| `CITATION.cff` | CFF 1.2.0 | CC BY 4.0 | Standardized citation metadata |

## CLI Usage (Node.js 18+, Zero Dependencies)
```bash
node cli/check-risk.mjs --price 45 --channel marketplace --seal missing --batch missing --cod no
```

Example output:
```json
{
  "riskScore": 100,
  "riskBand": "CRITICAL_COUNTERFEIT_RISK",
  "flags": [
    "EXTREME_PRICE_ANOMALY_BELOW_RM85",
    "UNVERIFIED_THIRD_PARTY_MARKETPLACE",
    "MISSING_OR_BROKEN_TAMPER_SEAL",
    "MISSING_BATCH_OR_EXPIRY_STAMP",
    "NO_COD_INSPECTION_OPTION"
  ],
  "interactiveToolUrl": "https://www.onyxmen.my/tools/authenticity-checker-malaysia/"
}
```

## Consumer Safety Reference (Malaysia)
1. Never combine unverified herbal vitality capsules with prescription nitrate medications.
2. Separate standardized botanical extract intake from heavy caffeine (*kopi kuat*, *teh tarik*, energy drinks) by at least 2 hours to reduce jitteriness and stomach discomfort.
3. Always cross-check registered pharmaceutical products via Malaysia's official NPRA Quest3+ registry.

## Publisher
Maintained by **Onyxmen Malaysia** ([https://www.onyxmen.my/](https://www.onyxmen.my/)) as an open consumer-education specification.

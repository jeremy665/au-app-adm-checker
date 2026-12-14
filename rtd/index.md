# au-app-adm-checker (MIT CLI & ES Module)

Zero-dependency Node.js 18+ CLI and library for deterministic **Australian Privacy Act 1988 (Cth) APP 1.7 to 1.9** Automated Decision-Making (ADM) screening, APP 1.8 privacy policy clause drafting, and CSV workflow register generation (commenced 10 December 2026).

- Interactive Browser Checker & 44-Policy AU Study: [theaiconsultancy.com.au/app-1-7-adm-compliance-checker-australia/](https://theaiconsultancy.com.au/app-1-7-adm-compliance-checker-australia/)
- NDIS & Healthcare AI Privacy Benchmark (58 AU Policies): [theaiconsultancy.com.au/ndis-healthcare-ai-privacy-benchmark-australia/](https://theaiconsultancy.com.au/ndis-healthcare-ai-privacy-benchmark-australia/)
- Australian AI Governance Guide: [theaiconsultancy.com.au/ai-governance-australia/](https://theaiconsultancy.com.au/ai-governance-australia/)
- Published by: [The AI Consultancy Australia](https://theaiconsultancy.com.au/)
- npm Package: [npmjs.com/package/au-app-adm-checker](https://www.npmjs.com/package/au-app-adm-checker)

## CLI Usage
```bash
npx au-app-adm-checker --entity over_3m --role substantial --areas hiring,eligibility --org "Southern Cross Logistics Pty Ltd"
npx au-app-adm-checker --entity health_provider --role sole --areas health_intake --csv > adm-register.csv
npx au-app-adm-checker --study
```

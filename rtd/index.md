# au-app-adm-checker (MIT CLI & ES Module)

Zero-dependency Node.js 18+ CLI and library for deterministic **Australian Privacy Act 1988 (Cth) APP 1.7 to 1.9** Automated Decision-Making (ADM) screening, APP 1.8 privacy policy clause drafting, and CSV workflow register generation (commenced 10 December 2026).

- Interactive Browser Checker & 16 Dec APP 1.8 Substance Study: [theaiconsultancy.com.au/app-1-7-adm-compliance-checker-australia/](https://theaiconsultancy.com.au/app-1-7-adm-compliance-checker-australia/)
- Direct Static Open Datasets (16 Dec 2026 CC-BY-4.0): [88 APP 1.8 Policy Records (.csv)](https://theaiconsultancy.com.au/datasets/au-app18-policy-records-2026-12-16.csv) | [APP 1.8 Rubric (.csv)](https://theaiconsultancy.com.au/datasets/au-app18-rubric-2026-12-16.csv) | [All 6 AU Open Datasets (/datasets/)](https://theaiconsultancy.com.au/datasets/)
- NDIS & Healthcare AI Privacy Benchmark (58 AU Policies): [theaiconsultancy.com.au/ndis-healthcare-ai-privacy-benchmark-australia/](https://theaiconsultancy.com.au/ndis-healthcare-ai-privacy-benchmark-australia/)
- Australian AI Governance, Agents & APP 8 Calculators: [AI Governance Australia](https://theaiconsultancy.com.au/ai-governance-australia/) | [AI Agents Australia](https://theaiconsultancy.com.au/ai-agents-australia/) | [Claude Pricing Australia](https://theaiconsultancy.com.au/claude-pricing-australia/) | [ChatGPT Pricing Australia](https://theaiconsultancy.com.au/chatgpt-pricing-australia/) | [AI Consulting Sydney & NSW](https://theaiconsultancy.com.au/ai-consulting-sydney/)
- Published by: [The AI Consultancy Australia](https://theaiconsultancy.com.au/)
- npm Package: [npmjs.com/package/au-app-adm-checker](https://www.npmjs.com/package/au-app-adm-checker)

## CLI Usage
```bash
npx au-app-adm-checker --entity over_3m --role substantial --areas hiring,eligibility --org "Southern Cross Logistics Pty Ltd"
npx au-app-adm-checker --entity health_provider --role sole --areas health_intake --csv > adm-register.csv
npx au-app-adm-checker --study
```

## 17 December 2026 Australian Governance & Open Data Release

- [Free Streamable HTTP MCP Server & Public JSON API (/mcp-server/)](https://theaiconsultancy.com.au/mcp-server/) - zero-auth read-only Australian compliance endpoint (`POST https://theaiconsultancy.com.au/api/mcp`) and public `/api/v1/*` JSON routes.
- [Australian Workplace AI Policy & Decision Register Generator (/workplace-ai-policy-template-australia/)](https://theaiconsultancy.com.au/workplace-ai-policy-template-australia/) - browser-local editable policy (.md/.txt/print), formula-safe AI Decision Register (.csv), and separate APP 1.7-1.9 public disclosure draft.
- [Open Australian AI Datasets Catalog (/datasets/)](https://theaiconsultancy.com.au/datasets/) - 7 static CSV/JSON benchmark datasets with SHA-256 checksums under CC BY 4.0.
- [AI Consulting Sydney & NSW Practice (/ai-consulting-sydney/)](https://theaiconsultancy.com.au/ai-consulting-sydney/) - senior Australian AI workflow engineering & governance delivery.
- [Machine-Readable Full Reference (llms-full.txt)](https://theaiconsultancy.com.au/llms-full.txt)

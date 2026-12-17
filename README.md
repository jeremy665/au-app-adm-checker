# au-app-adm-checker

Zero-dependency MIT CLI and Node.js ES module for deterministic **Australian Privacy Act 1988 (Cth) APP 1.7 to 1.9** Automated Decision-Making (ADM) disclosure screening, APP 1.8 privacy policy clause drafting, CSV governance register generation, and the December 2026 44-policy Australian readiness benchmark.

Built to accompany the interactive browser checker and 13 December 2026 Australian study at [theaiconsultancy.com.au/app-1-7-adm-compliance-checker-australia/](https://theaiconsultancy.com.au/app-1-7-adm-compliance-checker-australia/).

## Why this exists

Australia's **APP 1.7 to 1.9 automated decision-making transparency rules** commenced on **10 December 2026** (inserted by the *Privacy and Other Legislation Amendment Act 2024*). APP entities using computer programs (including rules engines, HR screening tools, underwriting models, and commercial LLM APIs) that make, or substantially and directly assist in making, decisions significantly affecting individuals must disclose three specific items under APP 1.8:

1. **APP 1.8(a)**: Kinds of personal information used in the operation of those computer programs.
2. **APP 1.8(b)**: Kinds of decisions made solely by the operation of such computer programs.
3. **APP 1.8(c)**: Kinds of decisions where a computer program performs an action substantially and directly related to making the decision (even when a human reviews the output).

In our **13 December 2026 audit of 70 major Australian sites** (44 readable static-HTML privacy policies):
- **27 / 44 (61%)** contained automated decision-making wording.
- **17 / 44 (39%)** showed no ADM disclosure clause in readable HTML.
- Only **1 / 44 (2%)** explicitly cited APP 1.7 to 1.9 by name.
- **4 / 44** mentioned "AI" in their policy without addressing ADM disclosure triggers.

## Quick start (npx / CLI)

```bash
# 1. Screen an APP entity using human-assisted AI scoring in hiring and eligibility
npx au-app-adm-checker \
  --entity over_3m \
  --role substantial \
  --areas hiring,eligibility \
  --org "Southern Cross Logistics Pty Ltd"

# 2. Export a governance register CSV for an Australian health or NDIS provider
npx au-app-adm-checker \
  --entity health_provider \
  --role sole \
  --areas health_intake \
  --csv > adm-register.csv

# 3. Print only the APP 1.8 privacy policy disclosure draft text
npx au-app-adm-checker --entity over_3m --role substantial --areas credit_pricing --org "Acme Pty Ltd" --clause

# 4. Inspect the 13 December 2026 44-policy Australian sector study (supports --json)
npx au-app-adm-checker --study
```

## ES Module API

```js
import {
  assessAdmDisclosure,
  generateAdmClauseDraft,
  buildAdmRegisterCsv,
  ADM_DECISION_AREAS,
  ADM_STUDY_DEC_2026,
} from 'au-app-adm-checker';

const assessment = assessAdmDisclosure({
  entityType: 'over_3m',
  programRole: 'substantial',
  usesPersonalInfo: 'yes',
  decisionAreas: ['hiring', 'credit_pricing'],
  orgName: 'Southern Cross Logistics Pty Ltd',
});

console.log(assessment.status);      // 'likely_required'
console.log(assessment.verdict);     // 'APP 1.7 to 1.9 disclosure likely required (human-assisted ADM)'
console.log(assessment.clauseDraft); // Structured APP 1.8(a)-(c) drafting template
console.log(assessment.registerCsv); // 8-column ADM workflow inventory CSV
```

## December 2026 Australian sector benchmark (44 readable policies)

| Sector | Readable Policies | ADM Clause Detected | Rate | AI Named Without ADM |
| --- | --- | --- | --- | --- |
| **Finance & Banking** | 9 | 9 | 100% | 0 |
| **Telco & Utilities** | 6 | 4 | 67% | 0 |
| **Health & Insurance** | 7 | 4 | 57% | 0 |
| **Tech, HR & Marketplaces** | 13 | 7 | 54% | 3 |
| **Retail & Transport** | 8 | 3 | 38% | 1 |
| **Resources & Industrial** | 1 | 0 | 0% | 0 |

## Statutory references

- *Privacy Act 1988 (Cth)*, Australian Privacy Principles **APP 1.7, APP 1.8, and APP 1.9** (inserted by the *Privacy and Other Legislation Amendment Act 2024*, commenced 10 December 2026)
- Office of the Australian Information Commissioner (OAIC), *APP Guidelines Chapter 1: Open and transparent management of personal information*
- *Privacy Act 1988 (Cth)* APP 8 (Cross-border disclosure of personal information)

*Operational engineering and drafting helper only, not legal advice. Confirm final privacy policy wording with Australian privacy counsel.*

## Links and resources

- Interactive Browser Checker & 13 Dec 2026 44-Policy AU Study: [theaiconsultancy.com.au/app-1-7-adm-compliance-checker-australia/](https://theaiconsultancy.com.au/app-1-7-adm-compliance-checker-australia/)
- Australian AI Governance & Privacy Act Architecture Guide: [theaiconsultancy.com.au/ai-governance-australia/](https://theaiconsultancy.com.au/ai-governance-australia/)
- Documentation & Live Browser Demo (GitHub Pages): [jeremy665.github.io/au-app-adm-checker/](https://jeremy665.github.io/au-app-adm-checker/)
- Companion Australian SMB AI Benchmark Dataset (CC-BY-4.0): [jeremy665.github.io/au-smb-ai-automation-benchmark-2026/](https://jeremy665.github.io/au-smb-ai-automation-benchmark-2026/)
- Sibling MIT Package (AU ATO Mod-89 ABN & GST Validator): [jeremy665.github.io/au-gst-invoice-validator/](https://jeremy665.github.io/au-gst-invoice-validator/)
- Published by: [The AI Consultancy Australia](https://theaiconsultancy.com.au/)

## License

MIT

<!-- tac-sprint8-p2-sync-2026-12-17 -->
## 17 December 2026 Australian AI Governance & Tooling Release

- **[AI Laws & Regulation in Australia (Dec 2026 Mapper)](https://theaiconsultancy.com.au/ai-laws-australia/)**: Free browser-local statutory applicability mapper covering the National AI Plan, Essential AI Practices, Privacy Act ss 6D-6E, APP 1.7-1.9, APP 8, ACL s 18 / ASIC Act s 12DA, Fair Work consultation, APRA CPS 230 and TGA 10 Nov 2026 CDSS guidance.
- **[Day-7 APP 1.7-1.9 One-Week Tracker (Dataset #8)](https://theaiconsultancy.com.au/app-1-7-adm-compliance-checker-australia/#week-1-tracker)**: Reproducible 17 December 2026 check of 37 screened major Australian privacy policies (84% ADM wording vs 3% explicit APP 1.7 citation) with open [CSV](https://theaiconsultancy.com.au/datasets/au-app17-week1-tracker-2026-12-17.csv) & [JSON](https://theaiconsultancy.com.au/datasets/au-app17-week1-tracker-2026-12-17.json).
- **[Microsoft 365 Copilot Pricing Australia Calculator](https://theaiconsultancy.com.au/microsoft-copilot-pricing-australia/)**: Native AUD seat cost, ATO half-cent upward 10% GST rounding, SharePoint oversharing and Bing web-search DPA guide.
- **[Open Datasets Catalog (8 Datasets, 16 CSV/JSON Files)](https://theaiconsultancy.com.au/datasets/)** & **[Zero-Auth AU Compliance MCP Server](https://theaiconsultancy.com.au/mcp-server/)**.

#!/usr/bin/env node
import {
  ADM_DECISION_AREAS,
  ADM_STUDY_DEC_2026,
  assessAdmDisclosure,
} from '../src/index.js';

const args = process.argv.slice(2);

function getFlag(name, fallback = undefined) {
  const idx = args.indexOf(`--${name}`);
  if (idx === -1) return fallback;
  const next = args[idx + 1];
  if (!next || next.startsWith('--')) return true;
  return next;
}

const hasFlag = (name) => args.includes(`--${name}`);

if (hasFlag('help') || hasFlag('h') || args.length === 0) {
  console.log(`au-app-adm-checker v1.0.0
Zero-dependency Australian Privacy Act 1988 APP 1.7-1.9 ADM disclosure checker,
OAIC privacy policy clause draft generator, CSV register exporter, and Dec 2026 AU study.
Interactive browser version: https://theaiconsultancy.com.au/app-1-7-adm-compliance-checker-australia/

Usage:
  au-app-adm-checker --entity over_3m --role substantial --areas hiring,eligibility --org "Acme Pty Ltd"
  au-app-adm-checker --entity health_provider --role sole --areas health_intake --csv > adm-register.csv
  au-app-adm-checker --study [--json]

Options:
  --entity <id>     over_3m | health_provider | credit_or_govt | small_exempt (default: over_3m)
  --role <id>       sole | substantial | admin_only (default: substantial)
  --pii <yes|no>    Whether personal information enters the computer program (default: yes)
  --areas <list>    Comma-separated IDs: ${ADM_DECISION_AREAS.map((a) => a.id).join(', ')}
  --org <name>      Organisation name for the APP 1.8 privacy policy clause draft
  --clause          Print only the APP 1.7-1.9 disclosure clause draft text
  --csv             Export the ADM governance register in CSV format
  --study           Print the 13 Dec 2026 44-policy Australian APP 1.7-1.9 study summary
  --json            Output structured JSON for CI or compliance pipelines
  --version         Print package version
  --help            Show this help text
`);
  process.exit(0);
}

if (hasFlag('version') || hasFlag('v')) {
  console.log('1.0.0');
  process.exit(0);
}

const asJson = hasFlag('json');

if (hasFlag('study')) {
  if (asJson) {
    console.log(JSON.stringify(ADM_STUDY_DEC_2026, null, 2));
  } else {
    const s = ADM_STUDY_DEC_2026;
    console.log(`Australian APP 1.7-1.9 ADM Privacy Policy Study (${s.checkedDate})`);
    console.log(`Law Commenced:         ${s.lawCommencedDate}`);
    console.log(`URLs Checked:          ${s.urlsChecked} (${s.readablePolicies} readable static-HTML policies)`);
    console.log(`ADM Clause Present:    ${s.admClauseCount}/${s.readablePolicies} (${s.admClausePct}%)`);
    console.log(`No ADM Clause Found:   ${s.noAdmDetectedCount}/${s.readablePolicies} (${s.noAdmDetectedPct}%)`);
    console.log(`Explicit APP 1.7 Cite: ${s.explicitApp17CitationCount}/${s.readablePolicies} (${s.explicitApp17CitationPct}%)`);
    console.log(`Updated Around Window: ${s.updatedWindowCount}/${s.readablePolicies} (${s.updatedWindowPct}%)`);
    console.log('');
    console.log('Sector Breakdown:');
    for (const row of s.sectors) {
      console.log(`  - ${row.sector}: ${row.adm}/${row.readable} (${row.pct}%) | AI-only without ADM: ${row.aiOnly}`);
    }
    console.log('');
    console.log(`Full interactive study: ${s.source}`);
  }
  process.exit(0);
}

const areasFlag = getFlag('areas');
const decisionAreas = typeof areasFlag === 'string'
  ? areasFlag.split(',').map((s) => s.trim()).filter(Boolean)
  : undefined;

const result = assessAdmDisclosure({
  entityType: getFlag('entity', 'over_3m'),
  programRole: getFlag('role', 'substantial'),
  usesPersonalInfo: getFlag('pii', 'yes'),
  decisionAreas,
  orgName: typeof getFlag('org') === 'string' ? getFlag('org') : '',
});

if (hasFlag('csv')) {
  process.stdout.write(result.registerCsv);
  process.exit(0);
}

if (hasFlag('clause')) {
  console.log(result.clauseDraft);
  process.exit(0);
}

if (asJson) {
  console.log(JSON.stringify(result, null, 2));
} else {
  console.log(`Status:          ${result.status}`);
  console.log(`Verdict:         ${result.verdict}`);
  console.log(`Organisation:    ${result.orgName}`);
  console.log(`Decision Areas:  ${result.selectedAreas.join(', ')} (${result.selectedCount})`);
  console.log(`Statutory Basis: ${result.statutoryBasis}`);
  console.log('');
  console.log(`Summary: ${result.summary}`);
  console.log('');
  console.log('--- APP 1.7 to 1.9 Disclosure Draft ---');
  console.log(result.clauseDraft);
  console.log('');
  console.log('Next Steps:');
  result.checklist.forEach((item, idx) => console.log(`  ${idx + 1}. ${item}`));
}

process.exit(0);

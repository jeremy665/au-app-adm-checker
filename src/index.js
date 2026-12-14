/**
 * Australian Privacy Act 1988 (Cth) APP 1.7 to 1.9 Automated Decision-Making (ADM)
 * disclosure checker, clause draft generator, CSV register exporter, and Dec 2026 study.
 *
 * Interactive browser version and full 44-policy Australian benchmark:
 * https://theaiconsultancy.com.au/app-1-7-adm-compliance-checker-australia/
 *
 * Operational engineering and drafting helper only; not legal advice.
 */

export const ADM_ENTITY_TYPES = [
  'over_3m',
  'health_provider',
  'credit_or_govt',
  'small_exempt',
];

export const ADM_PROGRAM_ROLES = [
  'sole',
  'substantial',
  'admin_only',
];

export const ADM_DECISION_AREAS = [
  {
    id: 'hiring',
    label: 'Hiring, CV screening, shortlisting, or staff scoring',
    dataKinds: 'employment applications, resumes, work history, qualifications, and assessment scores',
    soleExample: 'automated rejection or shortlisting of job applicants against role threshold rules',
    assistedExample: 'automated candidate ranking, keyword scoring, or interview prioritisation reviewed by hiring staff',
  },
  {
    id: 'credit_pricing',
    label: 'Credit limits, lending, insurance underwriting, or dynamic pricing',
    dataKinds: 'financial history, credit records, transaction profiles, claims history, and risk attributes',
    soleExample: 'automated approval, decline, or limit setting for credit, trade accounts, or quotes',
    assistedExample: 'automated risk scoring, pricing bands, or underwriting triage reviewed by an officer',
  },
  {
    id: 'eligibility',
    label: 'Service eligibility, claims triage, tenancy, or benefit approvals',
    dataKinds: 'identity details, eligibility evidence, application forms, and account history',
    soleExample: 'automated approval or refusal of service access, claims, or programme eligibility',
    assistedExample: 'automated eligibility pre-checks and exception routing supporting human case assessors',
  },
  {
    id: 'account_risk',
    label: 'Fraud flagging, account suspension, or contract termination',
    dataKinds: 'account activity logs, device/session signals, payment behaviour, and identity checks',
    soleExample: 'automated account holds, transaction blocks, or service restrictions',
    assistedExample: 'automated anomaly alerts and risk scores escalated to compliance or operations staff',
  },
  {
    id: 'health_intake',
    label: 'Clinical intake triage, NDIS prioritisation, or patient routing',
    dataKinds: 'referral records, health or NDIS plan details, and appointment urgency indicators',
    soleExample: 'automated intake queue placement or referral routing rules',
    assistedExample: 'automated extraction of referral urgency and missing documents reviewed by clinicians',
  },
];

export const ADM_STUDY_DEC_2026 = {
  checkedDate: '13 December 2026',
  lawCommencedDate: '10 December 2026',
  source: 'https://theaiconsultancy.com.au/app-1-7-adm-compliance-checker-australia/',
  urlsChecked: 70,
  readablePolicies: 44,
  admClauseCount: 27,
  admClausePct: 61,
  noAdmDetectedCount: 17,
  noAdmDetectedPct: 39,
  explicitApp17CitationCount: 1,
  explicitApp17CitationPct: 2,
  aiMentionedWithoutAdmCount: 4,
  updatedWindowCount: 13,
  updatedWindowPct: 30,
  sectors: [
    {
      sector: 'Finance & Banking',
      readable: 9,
      adm: 9,
      pct: 100,
      aiOnly: 0,
      note: 'All 9 readable banking, super, and fintech policies included ADM wording; 4 visibly dated 8 to 10 Dec 2026.',
    },
    {
      sector: 'Telco & Utilities',
      readable: 6,
      adm: 4,
      pct: 67,
      aiOnly: 0,
      note: 'Major energy and telecom policies updated between 2 and 10 Dec 2026.',
    },
    {
      sector: 'Health & Insurance',
      readable: 7,
      adm: 4,
      pct: 57,
      aiOnly: 0,
      note: 'Higher uptake in large health funds; several general insurers showed no static-HTML ADM clause.',
    },
    {
      sector: 'Tech, HR & Marketplaces',
      readable: 13,
      adm: 7,
      pct: 54,
      aiOnly: 3,
      note: 'HR platforms led dated updates (30 Nov 2026); 3 software policies named AI without ADM wording.',
    },
    {
      sector: 'Retail & Transport',
      readable: 8,
      adm: 3,
      pct: 38,
      aiOnly: 1,
      note: 'Major grocery, office retail, and airline policies updated 2 to 10 Dec; broader retail lagged.',
    },
    {
      sector: 'Resources & Industrial',
      readable: 1,
      adm: 0,
      pct: 0,
      aiOnly: 0,
      note: 'Small readable sample (B2B industrial orgs often have lower consumer ADM exposure).',
    },
  ],
};

function csvEscape(v) {
  const s = String(v ?? '').replace(/\r?\n/g, ' ');
  return /[",]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

function normalizeDecisionAreas(input) {
  if (Array.isArray(input)) {
    return input.map((v) => String(v).trim()).filter(Boolean);
  }
  if (typeof input === 'string' && input.trim()) {
    return input.split(',').map((v) => v.trim()).filter(Boolean);
  }
  return ['hiring', 'eligibility'];
}

export function assessAdmDisclosure(raw = {}) {
  const entityType = ADM_ENTITY_TYPES.includes(raw.entityType)
    ? raw.entityType
    : 'over_3m';
  const programRole = ADM_PROGRAM_ROLES.includes(raw.programRole)
    ? raw.programRole
    : 'substantial';
  const usesPersonalInfo = (raw.usesPersonalInfo === 'no' || raw.usesPersonalInfo === false) ? 'no' : 'yes';
  const rawAreas = normalizeDecisionAreas(raw.decisionAreas);
  const selectedAreas = ADM_DECISION_AREAS.filter((a) => rawAreas.includes(a.id));
  const activeAreas = selectedAreas.length ? selectedAreas : [ADM_DECISION_AREAS[0]];
  const orgClean = String(raw.orgName || '').trim().replace(/[\u2014\u2013]/g, '-').slice(0, 80) || '[Your Organisation Name]';

  const isAppEntity = entityType !== 'small_exempt';
  const triggersProgram = programRole === 'sole' || programRole === 'substantial';
  const triggersPii = usesPersonalInfo === 'yes';

  let status = 'likely_required';
  let verdict = 'APP 1.7 to 1.9 disclosure likely required';
  let summary = 'All three statutory triggers appear present: APP entity coverage, personal information used by a computer program, and outputs making or substantially assisting decisions affecting individuals.';

  if (!isAppEntity) {
    status = 'unlikely_exempt';
    verdict = 'Small business exemption may apply (verify exceptions)';
    summary = 'Private Australian businesses under A$3 million annual turnover are generally exempt from the Privacy Act 1988, unless they provide health services, trade in personal information, handle TFNs/credit, or contract with the Commonwealth.';
  } else if (!triggersPii) {
    status = 'unlikely_exempt';
    verdict = 'APP 1.7 unlikely to trigger (no personal information used)';
    summary = 'APP 1.7 requires personal information about an individual to be used in operating the computer program. Verify that no names, emails, IP identifiers, or inferred personal traits enter prompts or scoring rules.';
  } else if (!triggersProgram) {
    status = 'review_edge_case';
    verdict = 'Internal admin workflow: confirm zero decision influence';
    summary = 'Pure internal drafting, spelling, or generic formatting does not normally trigger APP 1.7. Re-check if outputs rank, score, filter, or shape decisions about customers, patients, or applicants.';
  } else if (programRole === 'substantial') {
    status = 'likely_required';
    verdict = 'APP 1.7 to 1.9 disclosure likely required (human-assisted ADM)';
    summary = 'Under OAIC APP 1 Guidelines, keeping a human in the loop does not automatically exclude a workflow where software scoring, screening, or recommendations substantially and directly shape the outcome.';
  }

  const dataKindsList = [...new Set(activeAreas.map((a) => a.dataKinds))];
  const soleList = activeAreas.map((a) => a.soleExample);
  const assistedList = activeAreas.map((a) => a.assistedExample);

  const soleSentence = programRole === 'sole'
    ? `Decisions made solely by computer programs may include: ${soleList.join('; ')}.`
    : 'We do not currently rely on computer programs to make decisions with a significant effect on individuals solely without human review. [Delete or list any fully automated workflows before publishing.]';

  const assistedSentence = programRole === 'admin_only'
    ? 'We currently limit automated tools to internal administrative drafting and non-decision workflows. If we introduce scoring or screening tools that substantially inform decisions about individuals, we will update this notice before launch.'
    : `Decisions where a computer program performs an action substantially and directly related to making the decision (with human review) may include: ${assistedList.join('; ')}.`;

  const clauseDraft = [
    `Automated decision-making (APP 1.7 to 1.9 Disclosure Draft for ${orgClean})`,
    '',
    `${orgClean} uses software systems, rules engines, and commercial AI tools to support selected operational workflows. Where a computer program uses personal information to make, or substantially and directly assist in making, a decision that could reasonably be expected to significantly affect an individual's rights or interests:`,
    '',
    `1. Kinds of personal information used (APP 1.8(a)): ${dataKindsList.join('; ')}.`,
    `2. Decisions made solely by computer programs (APP 1.8(b)): ${soleSentence}`,
    `3. Decisions substantially assisted by computer programs (APP 1.8(c)): ${assistedSentence}`,
    '',
    'How to enquire or request human review: Individuals may contact our Privacy Officer at [privacy@yourdomain.com.au] with questions about how their personal information is handled in these processes.',
    '',
    'Drafting note: Operational template only, not legal advice. Confirm exact workflow scope and wording with Australian privacy counsel before updating your published APP Privacy Policy.',
  ].join('\n');

  const csvHeader = [
    'Workflow Area',
    'Automation Role',
    'Personal Information Used (APP 1.8a)',
    'Significant Effect Assessment (APP 1.7/1.9)',
    'Human Review Gate',
    'System / Vendor',
    'Named Owner',
    'Last Reviewed',
  ];
  const csvRows = activeAreas.map((a) => [
    a.label,
    programRole === 'sole' ? 'Solely automated' : programRole === 'substantial' ? 'Substantially assisted (human review)' : 'Internal admin only',
    a.dataKinds,
    status === 'likely_required' ? 'Disclose under APP 1.8' : 'Verify & document rationale',
    programRole === 'sole' ? 'Add escalation / human appeal path' : 'Named reviewer sign-off logged',
    '[Enter tool or API + AU/ZDR status]',
    '[Assign senior owner]',
    '2026-12-13',
  ]);
  const registerCsv = [csvHeader, ...csvRows].map((row) => row.map(csvEscape).join(',')).join('\n') + '\n';

  const checklist = [
    'Inventory every AI model, rules engine, HR filter, and scoring spreadsheet touching customer, patient, or applicant records.',
    'Confirm commercial zero-data-retention API terms and APP 8 overseas disclosure controls before linking personal data.',
    'Have Australian legal counsel verify your final APP 1.8 wording against the OAIC Chapter 1 APP Guidelines (commenced 10 Dec 2026).',
    'Assign one named internal owner to update the register and privacy policy whenever a new workflow goes live.',
  ];

  return {
    status,
    verdict,
    summary,
    entityType,
    programRole,
    usesPersonalInfo,
    orgName: orgClean,
    selectedCount: activeAreas.length,
    selectedAreas: activeAreas.map((a) => a.id),
    statutoryBasis: 'Privacy Act 1988 (Cth), APP 1.7 to 1.9 (inserted by the Privacy and Other Legislation Amendment Act 2024, commenced 10 December 2026); OAIC APP Guidelines Chapter 1.',
    clauseDraft,
    registerCsv,
    checklist,
  };
}

export function generateAdmClauseDraft(raw = {}) {
  return assessAdmDisclosure(raw).clauseDraft;
}

export function buildAdmRegisterCsv(raw = {}) {
  return assessAdmDisclosure(raw).registerCsv;
}

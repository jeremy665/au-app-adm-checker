import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  ADM_ENTITY_TYPES,
  ADM_PROGRAM_ROLES,
  ADM_DECISION_AREAS,
  ADM_STUDY_DEC_2026,
  assessAdmDisclosure,
  generateAdmClauseDraft,
  buildAdmRegisterCsv,
} from '../src/index.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CLI = path.join(ROOT, 'bin', 'cli.js');

test('assessAdmDisclosure flags human-assisted and solely automated workflows for APP entities', () => {
  const assisted = assessAdmDisclosure({
    entityType: 'over_3m',
    programRole: 'substantial',
    usesPersonalInfo: 'yes',
    decisionAreas: ['hiring', 'credit_pricing'],
    orgName: 'Southern Cross Logistics Pty Ltd',
  });
  assert.equal(assisted.status, 'likely_required');
  assert.match(assisted.verdict, /human-assisted ADM/i);
  assert.equal(assisted.selectedCount, 2);
  assert.ok(assisted.clauseDraft.includes('Southern Cross Logistics Pty Ltd'));
  assert.ok(assisted.clauseDraft.includes('APP 1.8(a)'));
  assert.ok(assisted.clauseDraft.includes('APP 1.8(b)'));
  assert.ok(assisted.clauseDraft.includes('APP 1.8(c)'));

  const sole = assessAdmDisclosure({
    entityType: 'health_provider',
    programRole: 'sole',
    usesPersonalInfo: 'yes',
    decisionAreas: ['health_intake'],
    orgName: 'Bayside Allied Health',
  });
  assert.equal(sole.status, 'likely_required');
  assert.equal(sole.verdict, 'APP 1.7 to 1.9 disclosure likely required');
  assert.ok(sole.clauseDraft.includes('automated intake queue placement'));
  assert.ok(sole.registerCsv.includes('Solely automated'));
  assert.ok(sole.registerCsv.includes('Add escalation / human appeal path'));
});

test('assessAdmDisclosure handles small business exemption, non-PII, and admin-only edge cases', () => {
  const small = assessAdmDisclosure({
    entityType: 'small_exempt',
    programRole: 'sole',
    usesPersonalInfo: 'yes',
    decisionAreas: ['hiring'],
  });
  assert.equal(small.status, 'unlikely_exempt');
  assert.match(small.verdict, /Small business exemption/i);

  const noPii = assessAdmDisclosure({
    entityType: 'credit_or_govt',
    programRole: 'substantial',
    usesPersonalInfo: 'no',
    decisionAreas: ['account_risk'],
  });
  assert.equal(noPii.status, 'unlikely_exempt');
  assert.match(noPii.verdict, /no personal information/i);

  const noPiiBool = assessAdmDisclosure({
    entityType: 'over_3m',
    programRole: 'substantial',
    usesPersonalInfo: false,
  });
  assert.equal(noPiiBool.status, 'unlikely_exempt');

  const admin = assessAdmDisclosure({
    entityType: 'over_3m',
    programRole: 'admin_only',
    usesPersonalInfo: 'yes',
    decisionAreas: ['eligibility'],
  });
  assert.equal(admin.status, 'review_edge_case');
  assert.ok(admin.clauseDraft.includes('internal administrative drafting'));
});

test('helpers generateAdmClauseDraft and buildAdmRegisterCsv match assessAdmDisclosure output', () => {
  const opts = {
    entityType: 'over_3m',
    programRole: 'substantial',
    decisionAreas: 'hiring,eligibility,account_risk',
    orgName: 'Pacific Trade Group',
  };
  const full = assessAdmDisclosure(opts);
  assert.equal(generateAdmClauseDraft(opts), full.clauseDraft);
  assert.equal(buildAdmRegisterCsv(opts), full.registerCsv);

  const lines = full.registerCsv.trim().split('\n');
  assert.equal(lines.length, 4);
  assert.ok(lines[0].includes('Workflow Area'));
  assert.ok(lines[0].includes('Personal Information Used (APP 1.8a)'));
});

test('ADM_STUDY_DEC_2026 totals and sector breakdown are internally consistent', () => {
  assert.equal(ADM_ENTITY_TYPES.length, 4);
  assert.equal(ADM_PROGRAM_ROLES.length, 3);
  assert.equal(ADM_DECISION_AREAS.length, 5);
  assert.equal(ADM_STUDY_DEC_2026.readablePolicies, 44);
  assert.equal(ADM_STUDY_DEC_2026.admClauseCount, 27);
  assert.equal(ADM_STUDY_DEC_2026.explicitApp17CitationCount, 1);

  const readableSum = ADM_STUDY_DEC_2026.sectors.reduce((acc, s) => acc + s.readable, 0);
  const admSum = ADM_STUDY_DEC_2026.sectors.reduce((acc, s) => acc + s.adm, 0);
  assert.equal(readableSum, ADM_STUDY_DEC_2026.readablePolicies);
  assert.equal(admSum, ADM_STUDY_DEC_2026.admClauseCount);
});

test('CLI supports --study, --json, --csv, --clause, and --version', () => {
  const ver = execFileSync(process.execPath, [CLI, '--version'], { encoding: 'utf8' }).trim();
  assert.equal(ver, '1.0.0');

  const studyRaw = execFileSync(process.execPath, [CLI, '--study', '--json'], { encoding: 'utf8' });
  const study = JSON.parse(studyRaw);
  assert.equal(study.readablePolicies, 44);
  assert.equal(study.admClausePct, 61);

  const assessRaw = execFileSync(
    process.execPath,
    [CLI, '--entity', 'over_3m', '--role', 'sole', '--areas', 'hiring,credit_pricing', '--org', 'Acme AU', '--json'],
    { encoding: 'utf8' }
  );
  const assess = JSON.parse(assessRaw);
  assert.equal(assess.status, 'likely_required');
  assert.equal(assess.selectedCount, 2);
  assert.equal(assess.orgName, 'Acme AU');

  const csvOut = execFileSync(
    process.execPath,
    [CLI, '--entity', 'health_provider', '--role', 'substantial', '--areas', 'health_intake', '--csv'],
    { encoding: 'utf8' }
  );
  assert.equal(csvOut.trim().split('\n').length, 2);
  assert.ok(csvOut.includes('Clinical intake triage'));

  const clauseOut = execFileSync(
    process.execPath,
    [CLI, '--entity', 'over_3m', '--role', 'substantial', '--org', 'Harbour Co', '--clause'],
    { encoding: 'utf8' }
  );
  assert.ok(clauseOut.includes('Harbour Co'));
  assert.ok(clauseOut.includes('APP 1.8(a)'));
});

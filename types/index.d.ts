export type AdmEntityType =
  | 'over_3m'
  | 'health_provider'
  | 'credit_or_govt'
  | 'small_exempt';

export type AdmProgramRole = 'sole' | 'substantial' | 'admin_only';

export type AdmDecisionAreaId =
  | 'hiring'
  | 'credit_pricing'
  | 'eligibility'
  | 'account_risk'
  | 'health_intake';

export type AdmStatus = 'likely_required' | 'review_edge_case' | 'unlikely_exempt';

export interface AdmDecisionArea {
  id: AdmDecisionAreaId;
  label: string;
  dataKinds: string;
  soleExample: string;
  assistedExample: string;
}

export interface AdmStudySector {
  sector: string;
  readable: number;
  adm: number;
  pct: number;
  aiOnly: number;
  note: string;
}

export interface AdmStudySummary {
  checkedDate: string;
  lawCommencedDate: string;
  source: string;
  urlsChecked: number;
  readablePolicies: number;
  admClauseCount: number;
  admClausePct: number;
  noAdmDetectedCount: number;
  noAdmDetectedPct: number;
  explicitApp17CitationCount: number;
  explicitApp17CitationPct: number;
  aiMentionedWithoutAdmCount: number;
  updatedWindowCount: number;
  updatedWindowPct: number;
  sectors: AdmStudySector[];
}

export interface AdmAssessmentInput {
  entityType?: AdmEntityType;
  programRole?: AdmProgramRole;
  usesPersonalInfo?: 'yes' | 'no' | boolean;
  decisionAreas?: AdmDecisionAreaId[] | string;
  orgName?: string;
}

export interface AdmAssessmentResult {
  status: AdmStatus;
  verdict: string;
  summary: string;
  entityType: AdmEntityType;
  programRole: AdmProgramRole;
  usesPersonalInfo: 'yes' | 'no';
  orgName: string;
  selectedCount: number;
  selectedAreas: AdmDecisionAreaId[];
  statutoryBasis: string;
  clauseDraft: string;
  registerCsv: string;
  checklist: string[];
}

export const ADM_ENTITY_TYPES: AdmEntityType[];
export const ADM_PROGRAM_ROLES: AdmProgramRole[];
export const ADM_DECISION_AREAS: AdmDecisionArea[];
export const ADM_STUDY_DEC_2026: AdmStudySummary;

export function assessAdmDisclosure(input?: AdmAssessmentInput): AdmAssessmentResult;
export function generateAdmClauseDraft(input?: AdmAssessmentInput): string;
export function buildAdmRegisterCsv(input?: AdmAssessmentInput): string;

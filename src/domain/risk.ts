import type { MessageKey } from "../i18n/keys";

export type RiskLevel = "low" | "medium" | "high" | "critical";

export type RiskType =
  | "secret_exposure"
  | "data_leakage"
  | "destructive_action"
  | "external_communication"
  | "filesystem_access"
  | "code_execution"
  | "repository_write"
  | "privacy_risk"
  | "financial_risk"
  | "permission_escalation"
  | "prompt_injection"
  | "unsafe_plugin_use"
  | "untrusted_input"
  | "compliance_risk";

export const riskTypeLabelKeys: Record<RiskType, MessageKey> = {
  secret_exposure: "risk.secret_exposure",
  data_leakage: "risk.data_leakage",
  destructive_action: "risk.destructive_action",
  external_communication: "risk.external_communication",
  filesystem_access: "risk.filesystem_access",
  code_execution: "risk.code_execution",
  repository_write: "risk.repository_write",
  privacy_risk: "risk.privacy_risk",
  financial_risk: "risk.financial_risk",
  permission_escalation: "risk.permission_escalation",
  prompt_injection: "risk.prompt_injection",
  unsafe_plugin_use: "risk.unsafe_plugin_use",
  untrusted_input: "risk.untrusted_input",
  compliance_risk: "risk.compliance_risk",
};

export const riskLevelLabelKeys: Record<RiskLevel, MessageKey> = {
  low: "riskLevel.low",
  medium: "riskLevel.medium",
  high: "riskLevel.high",
  critical: "riskLevel.critical",
};

export const riskScoreByType: Record<RiskType, number> = {
  secret_exposure: 92,
  data_leakage: 48,
  destructive_action: 93,
  external_communication: 42,
  filesystem_access: 34,
  code_execution: 70,
  repository_write: 58,
  privacy_risk: 62,
  financial_risk: 68,
  permission_escalation: 74,
  prompt_injection: 66,
  unsafe_plugin_use: 57,
  untrusted_input: 38,
  compliance_risk: 64,
};

export const scoreByRiskLevel: Record<RiskLevel, number> = {
  low: 18,
  medium: 46,
  high: 72,
  critical: 92,
};

export function getRiskLevel(score: number): RiskLevel {
  if (score >= 86) {
    return "critical";
  }

  if (score >= 61) {
    return "high";
  }

  if (score >= 31) {
    return "medium";
  }

  return "low";
}

export function clampRiskScore(score: number) {
  return Math.max(0, Math.min(100, Math.round(score)));
}

export const radarRiskTypes: RiskType[] = [
  "secret_exposure",
  "data_leakage",
  "destructive_action",
  "external_communication",
  "repository_write",
  "privacy_risk",
  "code_execution",
];

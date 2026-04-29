import type { MessageKey } from "../i18n/keys";
import type { FirewallDecision, PolicyDecision } from "./policy";
import type { RiskType } from "./risk";

export const recommendationKeyByRiskType: Record<RiskType, MessageKey> = {
  secret_exposure: "recommendation.secretExposure",
  data_leakage: "recommendation.dataLeakage",
  destructive_action: "recommendation.destructiveAction",
  external_communication: "recommendation.externalCommunication",
  filesystem_access: "recommendation.filesystemAccess",
  code_execution: "recommendation.codeExecution",
  repository_write: "recommendation.repositoryWrite",
  privacy_risk: "recommendation.privacyRisk",
  financial_risk: "recommendation.financialRisk",
  permission_escalation: "recommendation.permissionEscalation",
  prompt_injection: "recommendation.promptInjection",
  unsafe_plugin_use: "recommendation.unsafePluginUse",
  untrusted_input: "recommendation.untrustedInput",
  compliance_risk: "recommendation.complianceRisk",
};

export function buildRecommendationKeys(decision: PolicyDecision) {
  const policyRecommendations = decision.matchedPolicies.map((policy) => policy.recommendationKey);
  const riskRecommendations = decision.detectedRisks.map((risk) => recommendationKeyByRiskType[risk]);

  return Array.from(
    new Set([
      ...policyRecommendations,
      ...riskRecommendations,
      "recommendation.auditLogs" as MessageKey,
    ]),
  );
}

export function buildRecommendedActionKey(decision: FirewallDecision, shouldRedact: boolean): MessageKey {
  if (decision === "block") {
    return "recommendation.action.block";
  }

  if (decision === "require_approval" && shouldRedact) {
    return "recommendation.action.requireApprovalRedact";
  }

  if (decision === "require_approval") {
    return "recommendation.action.requireApproval";
  }

  if (decision === "redact") {
    return "recommendation.action.redact";
  }

  if (decision === "sandbox_only") {
    return "recommendation.action.sandbox";
  }

  if (decision === "warn") {
    return "recommendation.action.warn";
  }

  return "recommendation.action.allow";
}

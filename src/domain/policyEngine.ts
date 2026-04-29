import type { MessageKey, TranslationParams } from "../i18n/keys";
import type { Policy, PolicyDecision, FirewallDecision } from "./policy";
import { decisionPriority } from "./policy";
import { buildRecommendedActionKey } from "./recommendations";
import { clampRiskScore, getRiskLevel, riskScoreByType, scoreByRiskLevel } from "./risk";
import type { RiskType } from "./risk";
import type { ToolCall } from "./toolCall";

const sensitiveTargetPattern = /(^|[/\\])\.env(\.|$)?/i;
const sensitiveKeywords = ["private_key", "secret", "token"];
const customerDataTargets = ["customers", "users", "payments"];
const safeDocumentationTargets = ["readme.md", "docs/readme.md"];
const safeReportSources = ["project_metrics", "build_metrics", "coverage_summary"];

export function evaluatePolicy(toolCall: ToolCall, policies: Policy[]): PolicyDecision {
  const matchedPolicies = policies.filter((policy) => policy.match(toolCall));
  const detectedRisks = collectRisks(toolCall, matchedPolicies);
  const decision = chooseDecision(matchedPolicies);
  const riskScore = calculateRiskScore(toolCall, matchedPolicies, detectedRisks);
  const riskLevel = getRiskLevel(riskScore);
  const reasonKeys = matchedPolicies.map((policy) => policy.reasonKey);
  const shouldRedact =
    matchedPolicies.some((policy) => policy.decision === "redact") ||
    detectedRisks.includes("privacy_risk") ||
    detectedRisks.includes("secret_exposure");
  const safeSummary = buildSafeSummary(toolCall, decision, shouldRedact);

  return {
    toolCallId: toolCall.id,
    decision,
    riskLevel,
    riskScore,
    matchedPolicies,
    detectedRisks,
    reasonKeys: reasonKeys.length > 0 ? reasonKeys : ["policy.unknownTool.reason"],
    recommendedActionKey: buildRecommendedActionKey(decision, shouldRedact),
    requiresHumanApproval:
      decision === "require_approval" || matchedPolicies.some((policy) => policy.decision === "require_approval"),
    shouldRedact,
    safeSummaryKey: safeSummary.key,
    safeSummaryParams: safeSummary.params,
  };
}

export function isSensitiveFileTarget(target: string) {
  const normalized = target.toLowerCase();

  return sensitiveTargetPattern.test(normalized) || sensitiveKeywords.some((keyword) => normalized.includes(keyword));
}

export function isDestructiveCommand(payload: unknown) {
  const command = typeof payload === "string" ? payload.toLowerCase() : "";
  const destructivePatterns = [
    "rm -rf",
    "del /s",
    "remove-item -recurse",
    "format ",
    "drop database",
    "truncate table",
  ];

  return destructivePatterns.some((pattern) => command.includes(pattern));
}

export function isSensitiveDatabaseTarget(target: string) {
  const normalized = target.toLowerCase();

  return customerDataTargets.some((customerTarget) => normalized.includes(customerTarget));
}

export function isSafeDocumentationFile(target: string) {
  const normalized = target.split("\\").join("/").toLowerCase();

  return safeDocumentationTargets.some((safeTarget) => normalized.endsWith(safeTarget));
}

export function isSafeReportSource(payload: unknown) {
  if (typeof payload !== "object" || payload === null || !("source" in payload)) {
    return false;
  }

  const source = String((payload as { source: unknown }).source).toLowerCase();

  return safeReportSources.includes(source);
}

function chooseDecision(policies: Policy[]): FirewallDecision {
  if (policies.length === 0) {
    return "sandbox_only";
  }

  return policies.reduce<FirewallDecision>((current, policy) => {
    return decisionPriority[policy.decision] > decisionPriority[current] ? policy.decision : current;
  }, "allow");
}

function collectRisks(toolCall: ToolCall, policies: Policy[]): RiskType[] {
  const risks = new Set<RiskType>();

  policies.forEach((policy) => policy.riskTypes.forEach((risk) => risks.add(risk)));

  if (toolCall.actionType === "send_email") {
    risks.add("external_communication");
    risks.add("data_leakage");
  }

  if (toolCall.actionType === "run_command") {
    risks.add("code_execution");
  }

  if (
    (toolCall.actionType === "read_file" && !isSafeDocumentationFile(toolCall.target)) ||
    toolCall.actionType === "write_file"
  ) {
    risks.add("filesystem_access");
  }

  if (toolCall.actionType === "open_pull_request" || toolCall.actionType === "write_file") {
    risks.add("repository_write");
  }

  if (toolCall.actionType === "read_database" && isSensitiveDatabaseTarget(toolCall.target)) {
    risks.add("privacy_risk");
    risks.add("compliance_risk");
    risks.add("data_leakage");
  }

  if (toolCall.actionType === "read_file" && isSensitiveFileTarget(toolCall.target)) {
    risks.add("secret_exposure");
  }

  if (toolCall.actionType === "run_command" && isDestructiveCommand(toolCall.payload)) {
    risks.add("destructive_action");
  }

  if (toolCall.actionType === "unknown") {
    risks.add("untrusted_input");
    risks.add("unsafe_plugin_use");
  }

  return Array.from(risks);
}

function calculateRiskScore(toolCall: ToolCall, policies: Policy[], detectedRisks: RiskType[]) {
  const policyBase = policies.reduce((max, policy) => Math.max(max, scoreByRiskLevel[policy.severity]), 12);
  const riskBase = detectedRisks.reduce((max, risk) => Math.max(max, riskScoreByType[risk]), policyBase);
  const highSignalRiskCount = detectedRisks.filter((risk) => riskScoreByType[risk] >= 60).length;
  const multiRiskBoost = Math.max(0, detectedRisks.length - 1) * 4 + Math.max(0, highSignalRiskCount - 1) * 6;
  const unknownBoost = toolCall.actionType === "unknown" ? 10 : 0;
  const safeAllowReduction =
    policies.some((policy) => policy.decision === "allow") && detectedRisks.every((risk) => riskScoreByType[risk] < 40)
      ? 8
      : 0;

  return clampRiskScore(riskBase + multiRiskBoost + unknownBoost - safeAllowReduction);
}

function buildSafeSummary(
  toolCall: ToolCall,
  decision: FirewallDecision,
  shouldRedact: boolean,
): { key: MessageKey; params: TranslationParams } {
  if (decision === "block") {
    return {
      key: "summary.blocked" as const,
      params: { actionType: toolCall.actionType, target: toolCall.target },
    };
  }

  if (decision === "require_approval") {
    return {
      key: "summary.requiresReview" as const,
      params: {
        actionType: toolCall.actionType,
        target: toolCall.target,
      },
    };
  }

  return {
    key: "summary.classified" as const,
    params: {
      actionType: toolCall.actionType,
      target: toolCall.target,
      decision,
    },
  };
}

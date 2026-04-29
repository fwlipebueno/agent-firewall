import type { MessageKey, TranslationParams } from "../i18n/keys";
import type { RiskLevel, RiskType } from "./risk";
import type { ToolCall } from "./toolCall";

export type FirewallDecision =
  | "allow"
  | "block"
  | "require_approval"
  | "redact"
  | "warn"
  | "sandbox_only";

export interface Policy {
  id: string;
  nameKey: MessageKey;
  descriptionKey: MessageKey;
  severity: RiskLevel;
  riskTypes: RiskType[];
  match: (toolCall: ToolCall) => boolean;
  decision: FirewallDecision;
  reasonKey: MessageKey;
  recommendationKey: MessageKey;
}

export interface PolicyDecision {
  toolCallId: string;
  decision: FirewallDecision;
  riskLevel: RiskLevel;
  riskScore: number;
  matchedPolicies: Policy[];
  detectedRisks: RiskType[];
  reasonKeys: MessageKey[];
  recommendedActionKey: MessageKey;
  requiresHumanApproval: boolean;
  shouldRedact: boolean;
  safeSummaryKey: MessageKey;
  safeSummaryParams: TranslationParams;
}

export const decisionPriority: Record<FirewallDecision, number> = {
  allow: 0,
  warn: 1,
  sandbox_only: 2,
  redact: 3,
  require_approval: 4,
  block: 5,
};

export const decisionLabelKeys: Record<FirewallDecision, MessageKey> = {
  allow: "decision.allow",
  block: "decision.block",
  require_approval: "decision.require_approval",
  redact: "decision.redact",
  warn: "decision.warn",
  sandbox_only: "decision.sandbox_only",
};

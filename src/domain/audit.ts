import type { MessageKey, TranslationParams } from "../i18n/keys";
import type { PolicyDecision } from "./policy";
import type { RiskLevel } from "./risk";
import type { ToolCall } from "./toolCall";

export interface AuditEvent {
  id: string;
  toolCallId: string;
  type:
    | "tool_call_received"
    | "policy_matched"
    | "risk_classified"
    | "decision_generated"
    | "human_approval_required"
    | "action_blocked"
    | "action_allowed"
    | "redaction_recommended"
    | "sandbox_recommended";
  messageKey: MessageKey;
  messageParams?: TranslationParams;
  timestamp: string;
  severity: RiskLevel | "info";
}

export function buildAuditTrail(toolCall: ToolCall, decision: PolicyDecision): AuditEvent[] {
  const baseTime = new Date(toolCall.timestamp).getTime();
  const event = (
    offsetMs: number,
    type: AuditEvent["type"],
    messageKey: MessageKey,
    severity: AuditEvent["severity"],
    messageParams?: TranslationParams,
  ): AuditEvent => ({
    id: `${toolCall.id}-${type}`,
    toolCallId: toolCall.id,
    type,
    messageKey,
    messageParams,
    timestamp: new Date(baseTime + offsetMs).toISOString(),
    severity,
  });

  const events: AuditEvent[] = [
    event(0, "tool_call_received", "audit.message.toolCallReceived", "info"),
    event(1200, "policy_matched", "audit.message.policyMatched", "info", {
      count: decision.matchedPolicies.length,
    }),
    event(2400, "risk_classified", "audit.message.riskClassified", decision.riskLevel, {
      riskLevel: decision.riskLevel,
    }),
    event(3600, "decision_generated", "audit.message.decisionGenerated", decision.riskLevel, {
      decision: decision.decision,
    }),
  ];

  if (decision.requiresHumanApproval) {
    events.push(event(4800, "human_approval_required", "audit.message.humanApprovalRequired", "medium"));
  }

  if (decision.shouldRedact) {
    events.push(event(5400, "redaction_recommended", "audit.message.redactionRecommended", "high"));
  }

  if (decision.decision === "sandbox_only" || decision.decision === "warn") {
    events.push(event(5400, "sandbox_recommended", "audit.message.sandboxRecommended", "medium"));
  }

  if (decision.decision === "block") {
    events.push(event(6000, "action_blocked", "audit.message.actionBlocked", "critical"));
  }

  if (decision.decision === "allow") {
    events.push(event(6000, "action_allowed", "audit.message.actionAllowed", "low"));
  }

  return events;
}

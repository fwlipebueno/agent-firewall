import type { AuditEvent } from "../domain/audit";
import { decisionLabelKeys, type PolicyDecision } from "../domain/policy";
import { riskLevelLabelKeys } from "../domain/risk";
import type { I18nContextValue } from "./I18nProvider";
import type { TranslationParams } from "./keys";

type Translate = I18nContextValue["t"];

export function formatDecisionSummary(t: Translate, decision: PolicyDecision) {
  const params: TranslationParams = {
    ...decision.safeSummaryParams,
    decision: t(decisionLabelKeys[decision.decision]),
    scope: decision.shouldRedact ? t("summary.scopeRedacted") : t("summary.scopeSafe"),
    redaction: decision.shouldRedact ? t("summary.redactionSuffix") : "",
  };

  return t(decision.safeSummaryKey, params);
}

export function formatAuditMessage(t: Translate, event: AuditEvent) {
  const params: TranslationParams = { ...(event.messageParams ?? {}) };

  if (typeof params.riskLevel === "string" && params.riskLevel in riskLevelLabelKeys) {
    params.riskLevel = t(riskLevelLabelKeys[params.riskLevel as keyof typeof riskLevelLabelKeys]);
  }

  if (typeof params.decision === "string" && params.decision in decisionLabelKeys) {
    params.decision = t(decisionLabelKeys[params.decision as keyof typeof decisionLabelKeys]);
  }

  return t(event.messageKey, params);
}

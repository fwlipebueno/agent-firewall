import { motion } from "framer-motion";
import { CheckCircle2, Clock3, LockKeyhole, Route, ShieldAlert, ShieldCheck } from "lucide-react";
import type { ReactNode } from "react";
import { decisionLabelKeys, type FirewallDecision, type PolicyDecision } from "../../domain/policy";
import { riskLevelLabelKeys, riskTypeLabelKeys } from "../../domain/risk";
import type { Scenario } from "../../domain/toolCall";
import { formatPayload } from "../../domain/toolCall";
import { formatDecisionSummary } from "../../i18n/formatters";
import type { MessageKey } from "../../i18n/keys";
import { useI18n } from "../../i18n/useI18n";
import { cn } from "../../lib/cn";

interface ToolCallInspectorProps {
  decision: PolicyDecision;
  recommendationKeys: MessageKey[];
  scenario: Scenario;
}

const decisionTone: Record<FirewallDecision, string> = {
  allow: "border-emerald-300/30 bg-emerald-300/[0.10] text-emerald-100",
  block: "border-red-300/35 bg-red-300/[0.14] text-red-100",
  require_approval: "border-amber-300/35 bg-amber-300/[0.12] text-amber-100",
  redact: "border-cyan-300/35 bg-cyan-300/[0.11] text-cyan-100",
  warn: "border-yellow-300/35 bg-yellow-300/[0.10] text-yellow-100",
  sandbox_only: "border-violet-300/35 bg-violet-300/[0.12] text-violet-100",
};

export function ToolCallInspector({ decision, recommendationKeys, scenario }: ToolCallInspectorProps) {
  const { t } = useI18n();
  const formattedPayload = formatPayload(scenario.toolCall.payload);
  const visibleRisks = decision.detectedRisks.map((risk) => t(riskTypeLabelKeys[risk]));
  const riskLabel = t(riskLevelLabelKeys[decision.riskLevel]);
  const eventTime = new Date(scenario.toolCall.timestamp).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

  return (
    <motion.section
      animate={{ opacity: 1, y: 0 }}
      className="inspector-stage"
      initial={{ opacity: 0, y: 10 }}
      key={scenario.id}
      transition={{ duration: 0.28 }}
    >
      <div className="inspector-backdrop" aria-hidden="true" />
      <div className="inspector-header relative z-10 flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <p className="section-kicker">{t("inspector.kicker")}</p>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <h2 className="max-w-[980px] text-3xl font-semibold tracking-[-0.035em] text-white lg:text-[2.15rem] lg:leading-[1.05] 2xl:text-4xl">{t(scenario.nameKey)}</h2>
            <span className={cn("status-pill", decisionTone[decision.decision])}>
              <ShieldAlert size={14} aria-hidden="true" />
              {t(decisionLabelKeys[decision.decision])}
            </span>
          </div>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-400">{t(scenario.messageKey)}</p>
        </div>

        <div className={cn("score-tile", `score-tile-${decision.riskLevel}`)} tabIndex={0}>
          <span>{t("decisionCard.scoreLabel")}</span>
          <strong>{decision.riskScore}</strong>
          <em>{riskLabel}</em>
          <div className="score-detail">
            <p>{t("score.detailTitle")}</p>
            <span>{t("decisionCard.policiesMatched")}: {decision.matchedPolicies.length}</span>
            <span>{t("decisionCard.humanReview")}: {decision.requiresHumanApproval ? t("decisionCard.requiresReview") : t("decisionCard.notRequired")}</span>
            <span>{t("decisionCard.redaction")}: {decision.shouldRedact ? t("decisionCard.recommended") : t("decisionCard.notRequired")}</span>
          </div>
        </div>
      </div>

      <div className="inspector-body-grid relative z-10 mt-4 grid gap-3">
        <div className="grid gap-3">
          <div className="safe-payload-card">
            <div className="mb-3 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-sm font-semibold text-cyan-100">
                <LockKeyhole size={16} aria-hidden="true" />
                {t("inspector.payload")}
              </div>
              <span className="terminal-chip">JSON</span>
            </div>
            <pre className="safe-scrollbar max-h-[6.4rem] overflow-auto whitespace-pre-wrap rounded-xl border border-white/10 bg-[#020712]/80 p-3 font-mono text-sm leading-6 text-slate-300">
              {decision.shouldRedact ? t("inspector.payloadRedacted") : formattedPayload}
            </pre>
          </div>

          <div className="inspector-fields">
            <InspectorField label={t("inspector.tool")} value={scenario.toolCall.toolName} />
            <InspectorField label={t("inspector.source")} value={scenario.toolCall.source} />
            <InspectorField label={t("inspector.target")} value={scenario.toolCall.target} />
            <InspectorField label={t("inspector.actionCategory")} value={scenario.toolCall.category} />
            <InspectorField label={t("inspector.agent")} value={scenario.toolCall.agentName} />
            <InspectorField icon={<Clock3 size={14} aria-hidden="true" />} label={t("inspector.time")} value={eventTime} />
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            <div className="info-card info-card-red">
              <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-red-100">
                <ShieldAlert size={16} aria-hidden="true" />
                {t("inspector.detectedRisks")}
              </div>
              <div className="flex flex-wrap gap-2">
                {visibleRisks.map((risk) => (
                  <span className="risk-token" key={risk}>{risk}</span>
                ))}
              </div>
            </div>

            <div className="info-card">
              <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-100">
                <Route size={16} aria-hidden="true" />
                {t("inspector.policyReasons")}
              </div>
              <div className="flex flex-wrap gap-2">
                {decision.reasonKeys.map((reasonKey) => (
                  <span className="reason-token" key={reasonKey}>{t(reasonKey)}</span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <aside className="recommendation-card">
          <div className="flex items-center gap-2 text-sm font-semibold text-cyan-100">
            <ShieldCheck size={16} aria-hidden="true" />
            {t("inspector.policyRecommendation")}
          </div>
          <p className="mt-4 text-sm font-semibold leading-6 text-white">{t(decision.recommendedActionKey)}</p>
          <p className="mt-2 text-sm leading-6 text-slate-400">{formatDecisionSummary(t, decision)}</p>
          <div className="mt-4 space-y-2">
            {recommendationKeys.slice(0, 5).map((key) => (
              <div className="recommendation-item" key={key}>
                <CheckCircle2 size={15} aria-hidden="true" />
                <span>{t(key)}</span>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </motion.section>
  );
}

interface InspectorFieldProps {
  icon?: ReactNode;
  label: string;
  value: string;
}

function InspectorField({ icon, label, value }: InspectorFieldProps) {
  return (
    <div className="field-card" title={value}>
      <p>{icon}{label}</p>
      <strong>{value}</strong>
    </div>
  );
}

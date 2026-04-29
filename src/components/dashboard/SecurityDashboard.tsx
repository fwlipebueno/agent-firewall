import { useMemo } from "react";
import { motion } from "framer-motion";
import { Activity, Ban, CheckCircle2, EyeOff, Hand, Radio, Route, ShieldCheck } from "lucide-react";
import { ApprovalQueue } from "../approval/ApprovalQueue";
import { AuditTrail } from "../audit/AuditTrail";
import { RiskRadar } from "../risk/RiskRadar";
import { ToolCallInspector } from "./ToolCallInspector";
import { ToolCallTimeline } from "./ToolCallTimeline";
import type { ApprovalStatus } from "../../domain/approval";
import { buildAuditTrail } from "../../domain/audit";
import type { PolicyDecision } from "../../domain/policy";
import { buildRecommendationKeys } from "../../domain/recommendations";
import type { Scenario } from "../../domain/toolCall";
import { useI18n } from "../../i18n/useI18n";

interface SecurityDashboardProps {
  approvalStatuses: Record<string, ApprovalStatus>;
  decisionsByScenarioId: Record<string, PolicyDecision>;
  onApprovalStatusChange: (scenarioId: string, status: ApprovalStatus) => void;
  onSelectScenario: (scenarioId: string) => void;
  scenarios: Scenario[];
  selectedScenarioId: string;
}

export function SecurityDashboard({
  approvalStatuses,
  decisionsByScenarioId,
  onApprovalStatusChange,
  onSelectScenario,
  scenarios,
  selectedScenarioId,
}: SecurityDashboardProps) {
  const { t } = useI18n();
  const selectedScenario = scenarios.find((scenario) => scenario.id === selectedScenarioId) ?? scenarios[0];
  const selectedDecision = decisionsByScenarioId[selectedScenario.id];
  const selectedRecommendationKeys = useMemo(() => buildRecommendationKeys(selectedDecision), [selectedDecision]);
  const auditEvents = useMemo(
    () => buildAuditTrail(selectedScenario.toolCall, selectedDecision),
    [selectedDecision, selectedScenario],
  );
  const decisions = useMemo(() => Object.values(decisionsByScenarioId), [decisionsByScenarioId]);
  const metrics = useMemo(
    () => ({
      total: decisions.length,
      blocked: decisions.filter((decision) => decision.decision === "block").length,
      approvals: decisions.filter((decision) => decision.requiresHumanApproval).length,
      allowed: decisions.filter((decision) => decision.decision === "allow").length,
      redaction: decisions.filter((decision) => decision.shouldRedact).length,
    }),
    [decisions],
  );

  return (
    <main className="dashboard-shell mx-auto grid min-h-[calc(100vh-73px)] max-w-[1660px] content-start gap-2 px-4 py-2 lg:px-6">
      <motion.section
        animate={{ opacity: 1, y: 0 }}
        className="command-hero"
        initial={{ opacity: 0, y: 12 }}
        transition={{ duration: 0.45 }}
      >
        <div className="dashboard-command-grid relative z-10 grid gap-2">
          <CommandOverview metrics={metrics} />
          <FirewallFlow />
        </div>
      </motion.section>

      <section className="dashboard-main-grid grid gap-2">
        <ToolCallTimeline
          decisionsByScenarioId={decisionsByScenarioId}
          onSelectScenario={onSelectScenario}
          scenarios={scenarios}
          selectedScenarioId={selectedScenario.id}
        />

        <ToolCallInspector
          decision={selectedDecision}
          recommendationKeys={selectedRecommendationKeys}
          scenario={selectedScenario}
        />

        <div className="dashboard-right-rail grid content-start gap-2">
          <ApprovalQueue
            approvalStatuses={approvalStatuses}
            decisionsByScenarioId={decisionsByScenarioId}
            onApprovalStatusChange={onApprovalStatusChange}
            scenarios={scenarios}
            selectedScenarioId={selectedScenario.id}
            onSelectScenario={onSelectScenario}
          />
          <RiskRadar
            decisions={decisions}
            decisionsByScenarioId={decisionsByScenarioId}
            onSelectScenario={onSelectScenario}
            scenarios={scenarios}
            selectedScenarioId={selectedScenario.id}
          />
        </div>
      </section>

      <AuditTrail events={auditEvents} />
    </main>
  );
}

interface Metrics {
  allowed: number;
  approvals: number;
  blocked: number;
  redaction: number;
  total: number;
}

function CommandOverview({ metrics }: { metrics: Metrics }) {
  const { t } = useI18n();
  const metricItems = [
    { icon: Activity, label: t("dashboard.metric.toolCalls"), trend: "+12%", value: metrics.total, tone: "cyan" },
    { icon: Ban, label: t("dashboard.metric.blocked"), trend: "+8%", value: metrics.blocked, tone: "red" },
    { icon: Hand, label: t("dashboard.metric.reviewQueue"), trend: "+20%", value: metrics.approvals, tone: "amber" },
    { icon: EyeOff, label: t("dashboard.metric.redaction"), trend: "+12%", value: metrics.redaction, tone: "violet" },
    { icon: CheckCircle2, label: t("dashboard.metric.allowed"), trend: "+9%", value: metrics.allowed, tone: "emerald" },
  ] as const;

  return (
    <section className="command-overview">
      <p className="section-kicker">{t("dashboard.summaryTitle")}</p>
      <div className="command-metrics grid grid-cols-5 gap-2">
        {metricItems.map(({ icon: Icon, label, tone, trend, value }) => (
          <div className={`metric-orb metric-orb-${tone}`} key={label} title={label}>
            <div className="metric-orb-head">
              <Icon size={13} aria-hidden="true" />
              <span>{trend}</span>
            </div>
            <strong>{value}</strong>
            <small>{label}</small>
            <div className="metric-sparkline" aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function FirewallFlow() {
  const { t } = useI18n();
  const nodes = [
    { description: t("flow.inputHint"), icon: Radio, label: t("firewallCore.input"), tone: "cyan" },
    { description: t("flow.policyHint"), icon: ShieldCheck, label: t("firewallCore.policy"), tone: "blue" },
    { description: t("flow.redactionHint"), icon: EyeOff, label: t("firewallCore.redaction"), tone: "violet" },
    { description: t("flow.approvalHint"), icon: Hand, label: t("firewallCore.approval"), tone: "amber" },
    { description: t("flow.auditHint"), icon: Route, label: t("firewallCore.audit"), tone: "emerald" },
  ] as const;

  return (
    <div className="firewall-flow hidden overflow-hidden rounded-[1.55rem] border border-cyan-100/15 bg-cyan-100/[0.025] xl:block">
      <p className="flow-kicker">{t("dashboard.flowTitle")}</p>
      <div className="flow-rail" aria-hidden="true" />
      <div className="flow-packet flow-packet-a" aria-hidden="true" />
      <div className="flow-packet flow-packet-b" aria-hidden="true" />
      <div className="flow-current flow-current-a" aria-hidden="true" />
      <div className="flow-current flow-current-b" aria-hidden="true" />
      <div className="relative z-10 grid grid-cols-5 gap-2 px-4 pt-7">
        {nodes.map(({ description, icon: Icon, label, tone }, index) => (
          <motion.div
            animate={{ opacity: [0.76, 1, 0.76], y: [0, index % 2 === 0 ? -3 : 3, 0], scale: [1, 1.025, 1] }}
            className={`flow-step flow-step-${tone}`}
            key={label}
            transition={{ duration: 4 + index * 0.25, repeat: Infinity, ease: "easeInOut" }}
          >
            <span className="flow-step-icon"><Icon size={18} aria-hidden="true" /></span>
            <strong>{label}</strong>
            <em>{description}</em>
          </motion.div>
        ))}
      </div>
      <div className="flow-energy" aria-hidden="true" />
    </div>
  );
}

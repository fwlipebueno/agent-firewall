import { Hand } from "lucide-react";
import type { ApprovalStatus } from "../../domain/approval";
import type { PolicyDecision } from "../../domain/policy";
import type { Scenario } from "../../domain/toolCall";
import { useI18n } from "../../i18n/useI18n";
import { ApprovalCard } from "./ApprovalCard";

interface ApprovalQueueProps {
  approvalStatuses: Record<string, ApprovalStatus>;
  decisionsByScenarioId: Record<string, PolicyDecision>;
  onApprovalStatusChange: (scenarioId: string, status: ApprovalStatus) => void;
  onSelectScenario: (scenarioId: string) => void;
  scenarios: Scenario[];
  selectedScenarioId: string;
}

export function ApprovalQueue({
  approvalStatuses,
  decisionsByScenarioId,
  onApprovalStatusChange,
  onSelectScenario,
  scenarios,
  selectedScenarioId,
}: ApprovalQueueProps) {
  const { t } = useI18n();
  const approvalScenarios = scenarios.filter((scenario) => decisionsByScenarioId[scenario.id]?.requiresHumanApproval);

  return (
    <aside className="side-panel flex min-h-[246px] flex-col">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="section-kicker text-amber-100/60">{t("approval.kicker")}</p>
          <h2 className="mt-1 text-xl font-semibold tracking-[-0.03em] text-white">{t("approval.title")}</h2>
        </div>
        <span className="count-badge count-badge-amber"><Hand size={14} aria-hidden="true" />{approvalScenarios.length}</span>
      </div>
      <p className="mt-2 text-sm leading-5 text-slate-400">{t("approval.note")}</p>
      <div className="panel-scroll safe-scrollbar mt-3 min-h-0 flex-1 max-h-[min(29vh,250px)] space-y-2 overflow-y-auto">
        {approvalScenarios.length === 0 ? (
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-sm text-slate-400">
            {t("approval.empty")}
          </div>
        ) : (
          approvalScenarios.map((scenario) => (
            <ApprovalCard
              decision={decisionsByScenarioId[scenario.id]}
              key={scenario.id}
              onSelectScenario={onSelectScenario}
              onStatusChange={onApprovalStatusChange}
              scenario={scenario}
              selected={selectedScenarioId === scenario.id}
              status={approvalStatuses[scenario.id] ?? "pending"}
            />
          ))
        )}
      </div>
    </aside>
  );
}

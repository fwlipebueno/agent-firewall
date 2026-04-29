import { Check, Eye, X } from "lucide-react";
import type { ApprovalStatus } from "../../domain/approval";
import type { PolicyDecision } from "../../domain/policy";
import { riskLevelLabelKeys } from "../../domain/risk";
import type { Scenario } from "../../domain/toolCall";
import { useI18n } from "../../i18n/useI18n";
import { cn } from "../../lib/cn";

interface ApprovalCardProps {
  decision: PolicyDecision;
  onSelectScenario: (scenarioId: string) => void;
  onStatusChange: (scenarioId: string, status: ApprovalStatus) => void;
  scenario: Scenario;
  selected: boolean;
  status: ApprovalStatus;
}

export function ApprovalCard({ decision, onSelectScenario, onStatusChange, scenario, selected, status }: ApprovalCardProps) {
  const { t } = useI18n();
  const riskLabel = t(riskLevelLabelKeys[decision.riskLevel]);

  return (
    <article className={cn("approval-card", `approval-card-${decision.riskLevel}`, selected && "approval-card-active")} onClick={() => onSelectScenario(scenario.id)}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-sm font-semibold leading-5 text-white">{t(scenario.nameKey)}</h3>
          <p className="mt-1 font-mono text-xs text-slate-500">{scenario.toolCall.actionType}</p>
        </div>
        <div className="approval-card-statuses">
          <span className={cn("approval-status", `approval-status-${status}`)}>
            {t(`approval.status.${status}`)}
          </span>
          <span className={cn("approval-risk", `approval-risk-${decision.riskLevel}`)}>{riskLabel}</span>
        </div>
      </div>
      <p className="mt-2 text-sm leading-5 text-slate-400">{t(scenario.messageKey)}</p>
      <div className="mt-3 grid grid-cols-3 gap-2">
        <button className="approval-action approval-action-allow" onClick={(event) => { event.stopPropagation(); onStatusChange(scenario.id, "approved"); }} type="button">
          <Check size={14} aria-hidden="true" />
          {t("approval.approve")}
        </button>
        <button className="approval-action approval-action-reject" onClick={(event) => { event.stopPropagation(); onStatusChange(scenario.id, "rejected"); }} type="button">
          <X size={14} aria-hidden="true" />
          {t("approval.reject")}
        </button>
        <button className="approval-action approval-action-review" onClick={(event) => { event.stopPropagation(); onStatusChange(scenario.id, "reviewed"); }} type="button">
          <Eye size={14} aria-hidden="true" />
          {t("approval.reviewed")}
        </button>
      </div>
    </article>
  );
}

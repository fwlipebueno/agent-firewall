import { ArrowRight, Database, FileText, Mail, PlusCircle, Terminal, GitPullRequestArrow } from "lucide-react";
import { decisionLabelKeys, type PolicyDecision } from "../../domain/policy";
import type { Scenario } from "../../domain/toolCall";
import { useI18n } from "../../i18n/useI18n";
import { cn } from "../../lib/cn";
import { RiskBadge } from "../policy/RiskBadge";

interface ToolCallTimelineProps {
  decisionsByScenarioId: Record<string, PolicyDecision>;
  onSelectScenario: (scenarioId: string) => void;
  scenarios: Scenario[];
  selectedScenarioId: string;
}

const iconByAction = {
  read_file: FileText,
  write_file: FileText,
  run_command: Terminal,
  send_email: Mail,
  call_api: ArrowRight,
  read_database: Database,
  create_issue: PlusCircle,
  open_pull_request: GitPullRequestArrow,
  generate_report: FileText,
  access_secret: FileText,
  unknown: ArrowRight,
} as const;

export function ToolCallTimeline({ decisionsByScenarioId, onSelectScenario, scenarios, selectedScenarioId }: ToolCallTimelineProps) {
  const { t } = useI18n();

  return (
    <aside className="side-panel tool-timeline-panel flex min-h-[390px] flex-col">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="section-kicker">{t("timeline.kicker")}</p>
          <h2 className="mt-1 text-xl font-semibold tracking-[-0.03em] text-white">{t("timeline.title")}</h2>
        </div>
        <div className="timeline-toolbar">
          <span className="timeline-filter">{t("timeline.filterAll")}</span>
          <span className="count-badge">{scenarios.length}</span>
        </div>
      </div>

      <div className="timeline-scroll panel-scroll safe-scrollbar mt-3 min-h-0 flex-1 max-h-[min(38vh,360px)] space-y-2 overflow-y-auto">
        {scenarios.map((scenario) => {
          const decision = decisionsByScenarioId[scenario.id];
          const Icon = iconByAction[scenario.toolCall.actionType] ?? ArrowRight;
          const selected = selectedScenarioId === scenario.id;

          return (
            <button
              className={cn("timeline-item", `timeline-item-${decision.riskLevel}`, selected && "timeline-item-active")}
              key={scenario.id}
              onClick={() => onSelectScenario(scenario.id)}
              type="button"
            >
              <span className="timeline-time">
                {new Date(scenario.toolCall.timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" })}
              </span>
              <span className={cn("timeline-icon", `timeline-icon-${decision.riskLevel}`)}>
                <Icon size={18} aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1 text-left">
                <span className="block text-sm font-semibold leading-5 text-white">{t(scenario.nameKey)}</span>
                <span className="mt-1 block font-mono text-xs text-slate-500" title={scenario.toolCall.actionType}>{scenario.toolCall.actionType}</span>
                <span className="mt-2 flex flex-wrap gap-2">
                  <span className="rounded-lg border border-white/10 bg-white/[0.035] px-2 py-1 text-[0.68rem] text-slate-300">
                    {t(decisionLabelKeys[decision.decision])}
                  </span>
                  <RiskBadge level={decision.riskLevel} />
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </aside>
  );
}

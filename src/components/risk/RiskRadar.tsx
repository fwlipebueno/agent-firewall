import { useState, type CSSProperties } from "react";
import { RadioTower } from "lucide-react";
import type { PolicyDecision } from "../../domain/policy";
import { radarRiskTypes, riskScoreByType, riskTypeLabelKeys, type RiskType } from "../../domain/risk";
import type { Scenario } from "../../domain/toolCall";
import { useI18n } from "../../i18n/useI18n";
import { cn } from "../../lib/cn";

interface RiskRadarProps {
  decisions: PolicyDecision[];
  decisionsByScenarioId: Record<string, PolicyDecision>;
  onSelectScenario: (scenarioId: string) => void;
  scenarios: Scenario[];
  selectedScenarioId: string;
}

export function RiskRadar({ decisions, decisionsByScenarioId, onSelectScenario, scenarios, selectedScenarioId }: RiskRadarProps) {
  const { t } = useI18n();
  const [selectedRisk, setSelectedRisk] = useState<RiskType>(radarRiskTypes[0]);
  const selectedScenarioDecision = decisionsByScenarioId[selectedScenarioId];
  const riskCounts = radarRiskTypes.map((risk) => ({
    count: decisions.filter((decision) => decision.detectedRisks.includes(risk)).length,
    label: t(riskTypeLabelKeys[risk]),
    risk,
  }));
  const maxCount = Math.max(1, ...riskCounts.map((item) => item.count));
  const selectedRiskItem = riskCounts.find((item) => item.risk === selectedRisk) ?? riskCounts[0];
  const overallScore = Math.max(0, ...decisions.map((decision) => decision.riskScore), riskScoreByType[selectedRisk]);
  const focusedScenario = scenarios.find((scenario) => decisionsByScenarioId[scenario.id]?.detectedRisks.includes(selectedRisk));

  return (
    <aside className="side-panel risk-radar-panel min-h-[260px]">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="section-kicker">{t("riskRadar.kicker")}</p>
          <h2 className="mt-1 text-xl font-semibold tracking-[-0.03em] text-white">{t("riskRadar.title")}</h2>
        </div>
        <RadioTower className="text-cyan-200" size={20} aria-hidden="true" />
      </div>
      <div className="mt-3 grid grid-cols-[88px_minmax(0,1fr)] gap-3 2xl:grid-cols-[104px_minmax(0,1fr)]">
        <div className="risk-orbit" style={{ "--risk-score": `${overallScore * 3.6}deg` } as CSSProperties}>
          <span>{overallScore}</span>
          <small>/100</small>
          <em>{selectedRiskItem.count}</em>
        </div>
        <div className="space-y-2">
          {riskCounts.slice(0, 5).map((item, index) => {
            const selectedScenarioHasRisk = Boolean(selectedScenarioDecision?.detectedRisks.includes(item.risk));

            return (
              <button
                className={cn(
                  "risk-radar-row",
                  selectedRisk === item.risk && "risk-radar-row-active",
                  selectedScenarioHasRisk && "risk-radar-row-linked",
                )}
                key={item.risk}
                onClick={() => {
                  setSelectedRisk(item.risk);
                  const matchingScenario = scenarios.find((scenario) => decisionsByScenarioId[scenario.id]?.detectedRisks.includes(item.risk));
                  if (matchingScenario) {
                    onSelectScenario(matchingScenario.id);
                  }
                }}
                type="button"
              >
                <div className="flex items-center justify-between gap-3 text-xs text-slate-300">
                  <span className="min-w-0 leading-4">{item.label}</span>
                  <span className="text-slate-500">{t("riskRadar.hits", { count: item.count })}</span>
                </div>
                <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white/[0.08]">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-red-400 via-amber-300 to-cyan-300"
                    style={{ width: `${Math.max(16, (item.count / maxCount) * 100 - index * 3)}%` }}
                  />
                </div>
              </button>
            );
          })}
        </div>
      </div>
      <div className="risk-radar-focus">
        <span>{t("riskRadar.focus")}</span>
        <strong>{focusedScenario ? t(focusedScenario.nameKey) : t("riskRadar.noFocus")}</strong>
        <p>{t("riskSummary.note")}</p>
      </div>
    </aside>
  );
}

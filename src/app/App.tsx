import { useMemo, useState } from "react";
import { AppShell } from "../components/layout/AppShell";
import { LandingHero } from "../components/landing/LandingHero";
import { SecurityDashboard } from "../components/dashboard/SecurityDashboard";
import { policies } from "../data/policies";
import { scenarios } from "../data/scenarios";
import type { ApprovalStatus } from "../domain/approval";
import { evaluatePolicy } from "../domain/policyEngine";

type Screen = "landing" | "dashboard";

export function App() {
  const [screen, setScreen] = useState<Screen>("landing");
  const [selectedScenarioId, setSelectedScenarioId] = useState(scenarios[0]?.id ?? "");
  const [approvalStatuses, setApprovalStatuses] = useState<Record<string, ApprovalStatus>>({});

  const decisionsByScenarioId = useMemo(() => {
    return Object.fromEntries(
      scenarios.map((scenario) => [scenario.id, evaluatePolicy(scenario.toolCall, policies)]),
    );
  }, []);

  const updateApprovalStatus = (scenarioId: string, status: ApprovalStatus) => {
    setApprovalStatuses((current) => ({
      ...current,
      [scenarioId]: status,
    }));
  };

  if (screen === "landing") {
    return (
      <LandingHero
        onStart={() => {
          setSelectedScenarioId(scenarios[0]?.id ?? "");
          setScreen("dashboard");
        }}
      />
    );
  }

  return (
    <AppShell onShowLanding={() => setScreen("landing")}>
      <SecurityDashboard
        approvalStatuses={approvalStatuses}
        decisionsByScenarioId={decisionsByScenarioId}
        onApprovalStatusChange={updateApprovalStatus}
        onSelectScenario={setSelectedScenarioId}
        scenarios={scenarios}
        selectedScenarioId={selectedScenarioId}
      />
    </AppShell>
  );
}

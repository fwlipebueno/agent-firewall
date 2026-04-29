import { AlertTriangle, CheckCircle2, Flame, ShieldAlert } from "lucide-react";
import { cn } from "../../lib/cn";
import { riskLevelLabelKeys, type RiskLevel } from "../../domain/risk";
import { useI18n } from "../../i18n/useI18n";

interface RiskBadgeProps {
  level: RiskLevel;
  compact?: boolean;
}

const levelStyles: Record<RiskLevel, string> = {
  low: "border-emerald-300/25 bg-emerald-300/10 text-emerald-100",
  medium: "border-amber-300/25 bg-amber-300/10 text-amber-100",
  high: "border-orange-300/25 bg-orange-300/10 text-orange-100",
  critical: "border-red-300/30 bg-red-300/10 text-red-100",
};

const icons = {
  low: CheckCircle2,
  medium: AlertTriangle,
  high: ShieldAlert,
  critical: Flame,
};

export function RiskBadge({ compact = false, level }: RiskBadgeProps) {
  const { t } = useI18n();
  const Icon = icons[level];

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-lg border font-medium capitalize",
        compact ? "px-2 py-1 text-[11px]" : "px-3 py-1.5 text-xs",
        levelStyles[level],
      )}
    >
      <Icon size={compact ? 12 : 14} aria-hidden="true" />
      {t(riskLevelLabelKeys[level])}
    </span>
  );
}

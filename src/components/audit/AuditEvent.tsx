import { motion } from "framer-motion";
import { Ban, CheckCircle2, EyeOff, LockKeyhole, Radio, Route, ShieldCheck } from "lucide-react";
import type { AuditEvent as AuditEventType } from "../../domain/audit";
import { useI18n } from "../../i18n/useI18n";

interface AuditEventProps {
  active: boolean;
  event: AuditEventType;
  index: number;
  onSelect: (eventId: string) => void;
}

const iconByType = {
  tool_call_received: Radio,
  policy_matched: Route,
  risk_classified: ShieldCheck,
  decision_generated: CheckCircle2,
  human_approval_required: LockKeyhole,
  action_blocked: Ban,
  action_allowed: CheckCircle2,
  redaction_recommended: EyeOff,
  sandbox_recommended: ShieldCheck,
};

export function AuditEvent({ active, event, index, onSelect }: AuditEventProps) {
  const { t } = useI18n();
  const Icon = iconByType[event.type] ?? ShieldCheck;
  const time = new Date(event.timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });

  return (
    <motion.button
      animate={{ opacity: 1, y: 0 }}
      className={`audit-node audit-node-${event.severity} ${active ? "audit-node-active" : ""}`}
      initial={{ opacity: 0, y: 10 }}
      onClick={() => onSelect(event.id)}
      transition={{ delay: index * 0.035, duration: 0.28 }}
      type="button"
    >
      <div className="audit-dot">
        <Icon size={17} aria-hidden="true" />
        <span>{index}</span>
      </div>
      <div className="audit-card">
        <div className="flex items-start justify-between gap-3">
          <h3>{t(`audit.type.${event.type}`)}</h3>
          <time>{time}</time>
        </div>
        <p>{t(event.messageKey, event.messageParams)}</p>
      </div>
    </motion.button>
  );
}

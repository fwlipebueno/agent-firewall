import { useEffect, useState } from "react";
import { LockKeyhole } from "lucide-react";
import type { AuditEvent as AuditEventType } from "../../domain/audit";
import { useI18n } from "../../i18n/useI18n";
import { AuditEvent } from "./AuditEvent";

interface AuditTrailProps {
  events: AuditEventType[];
}

export function AuditTrail({ events }: AuditTrailProps) {
  const { t } = useI18n();
  const [selectedEventId, setSelectedEventId] = useState(events[events.length - 1]?.id);
  useEffect(() => {
    setSelectedEventId(events[events.length - 1]?.id);
  }, [events]);
  const selectedEvent = events.find((event) => event.id === selectedEventId) ?? events[events.length - 1];
  const selectedTime = selectedEvent
    ? new Date(selectedEvent.timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" })
    : "";

  return (
    <section className={`audit-strip audit-strip-${selectedEvent?.severity ?? "info"}`} id="audit-trail">
      <div className="audit-header mb-3 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-300/25 bg-cyan-300/[0.08] text-cyan-100">
            <LockKeyhole size={18} aria-hidden="true" />
          </span>
          <div>
            <p className="section-kicker">{t("audit.kicker")}</p>
            <h2 className="text-xl font-semibold tracking-[-0.03em] text-white">{t("audit.title")}</h2>
          </div>
        </div>
        <span className="audit-state">{t("audit.selected")}</span>
      </div>

      <div className="audit-content-grid">
        <div className="audit-viewport safe-scrollbar overflow-x-auto pb-2">
          <div className="audit-line">
            {events.map((event, index) => (
              <AuditEvent
                active={selectedEvent?.id === event.id}
                event={event}
                index={index + 1}
                key={event.id}
                onSelect={setSelectedEventId}
              />
            ))}
          </div>
        </div>
        {selectedEvent ? (
          <aside className="audit-detail">
            <div className="audit-detail-copy">
              <span>{t("audit.eventDetail")}</span>
              <strong>{t(`audit.type.${selectedEvent.type}`)}</strong>
              <time>{selectedTime}</time>
              <p>{t(selectedEvent.messageKey, selectedEvent.messageParams)}</p>
            </div>
            <div className="audit-detail-orb" aria-hidden="true">
              <LockKeyhole size={22} />
            </div>
          </aside>
        ) : null}
      </div>
    </section>
  );
}

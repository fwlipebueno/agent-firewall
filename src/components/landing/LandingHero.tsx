import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, EyeOff, FileText, Filter, LockKeyhole, Network, ShieldCheck, UserRound } from "lucide-react";
import { useI18n } from "../../i18n/useI18n";

const principles = [
  { icon: ShieldCheck, titleKey: "landing.principle.policy", bodyKey: "landing.principle.policyBody" },
  { icon: EyeOff, titleKey: "landing.principle.redaction", bodyKey: "landing.principle.redactionBody" },
  { icon: UserRound, titleKey: "landing.principle.approval", bodyKey: "landing.principle.approvalBody" },
  { icon: Network, titleKey: "landing.principle.audit", bodyKey: "landing.principle.auditBody" },
] as const;

const callouts = [
  {
    bodyKey: "landing.callout.inputBody",
    className: "landing-callout-input",
    icon: ArrowRight,
    titleKey: "firewallCore.input",
    tone: "cyan",
  },
  {
    bodyKey: "landing.callout.policyBody",
    className: "landing-callout-policy",
    icon: Filter,
    titleKey: "firewallCore.policy",
    tone: "blue",
  },
  {
    bodyKey: "landing.callout.redactionBody",
    className: "landing-callout-redaction",
    icon: EyeOff,
    titleKey: "firewallCore.redaction",
    tone: "amber",
  },
  {
    bodyKey: "landing.callout.approvalBody",
    className: "landing-callout-approval",
    icon: UserRound,
    titleKey: "firewallCore.approval",
    tone: "amber",
  },
  {
    bodyKey: "landing.callout.auditBody",
    className: "landing-callout-audit",
    icon: FileText,
    titleKey: "firewallCore.audit",
    tone: "cyan",
  },
] as const;

interface LandingHeroProps {
  onStart: () => void;
}

export function LandingHero({ onStart }: LandingHeroProps) {
  const { t } = useI18n();
  const reduceMotion = useReducedMotion();

  return (
    <main className="landing-stage min-h-screen overflow-hidden text-white">
      <div className="landing-vignette" aria-hidden="true" />
      <section className="landing-composition">
        <motion.div
          animate={{ opacity: 1, y: 0 }}
          className="landing-copy"
          initial={{ opacity: 0, y: 18 }}
          transition={{ duration: 0.58, ease: "easeOut" }}
        >
          <div className="landing-badge">
            <ShieldCheck size={18} aria-hidden="true" />
            {t("landing.badge")}
          </div>

          <h1 className="landing-title">
            <span>Agent</span>
            <span>Firewall</span>
          </h1>

          <p className="landing-headline">{t("landing.headline")}</p>
          <p className="landing-body">{t("landing.body")}</p>

          <button className="landing-cta group" onClick={onStart} type="button">
            <ShieldCheck size={27} aria-hidden="true" />
            <span>{t("landing.start")}</span>
            <ArrowRight className="transition group-hover:translate-x-1.5" size={26} aria-hidden="true" />
          </button>

          <p className="landing-lock-note">
            <LockKeyhole size={15} aria-hidden="true" />
            {t("landing.godMode")}
          </p>

          <div className="landing-principles">
            {principles.map(({ bodyKey, icon: Icon, titleKey }, index) => (
              <motion.article
                animate={{ opacity: 1, y: 0 }}
                className="landing-principle-card"
                initial={{ opacity: 0, y: 14 }}
                key={titleKey}
                transition={{ delay: 0.12 + index * 0.055, duration: 0.42 }}
              >
                <span>
                  <Icon size={25} aria-hidden="true" />
                </span>
                <div>
                  <strong>{t(titleKey)}</strong>
                  <p>{t(bodyKey)}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </motion.div>

        <div className="landing-callout-layer" aria-label={t("landing.heroAlt")}>
          {callouts.map(({ bodyKey, className, icon: Icon, titleKey, tone }, index) => (
            <motion.article
              animate={{ opacity: 1, scale: 1, y: reduceMotion ? 0 : [0, index % 2 === 0 ? -5 : 5, 0] }}
              className={`landing-callout landing-callout-${tone} ${className}`}
              initial={{ opacity: 0, scale: 0.96 }}
              key={titleKey}
              transition={{ delay: 0.2 + index * 0.08, duration: 0.6, y: { duration: 6 + index * 0.4, repeat: Infinity, ease: "easeInOut" } }}
            >
              <span>
                <Icon size={29} aria-hidden="true" />
              </span>
              <div>
                <strong>{t(titleKey)}</strong>
                <p>{t(bodyKey)}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </section>
    </main>
  );
}

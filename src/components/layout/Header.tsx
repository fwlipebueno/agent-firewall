import { useEffect, useRef, useState } from "react";
import {
  Activity,
  Bell,
  CheckCircle2,
  ClipboardList,
  Languages,
  LayoutDashboard,
  LockKeyhole,
  PlugZap,
  ScrollText,
  Settings,
  ShieldAlert,
  ShieldCheck,
  X,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { supportedLocales, type MessageKey, type SupportedLocale } from "../../i18n/keys";
import { useI18n } from "../../i18n/useI18n";

interface HeaderProps {
  onShowLanding: () => void;
}

type NavId = "overview" | "policies" | "audit" | "integrations" | "settings";
type PanelId = Exclude<NavId, "overview" | "audit">;

interface PanelContent {
  icon: LucideIcon;
  intro: MessageKey;
  items: MessageKey[];
  title: MessageKey;
}

const panelContent: Record<PanelId, PanelContent> = {
  policies: {
    icon: ClipboardList,
    intro: "nav.panel.policiesIntro",
    items: ["nav.panel.policySensitive", "nav.panel.policyOutbound", "nav.panel.policyRepository"],
    title: "nav.panel.policiesTitle",
  },
  integrations: {
    icon: PlugZap,
    intro: "nav.panel.integrationsIntro",
    items: ["nav.panel.integrationOne", "nav.panel.integrationTwo", "nav.panel.integrationThree"],
    title: "nav.panel.integrationsTitle",
  },
  settings: {
    icon: Settings,
    intro: "nav.panel.settingsIntro",
    items: ["nav.panel.settingLanguage", "nav.panel.settingMotion", "nav.panel.settingSimulation"],
    title: "nav.panel.settingsTitle",
  },
};

export function Header({ onShowLanding }: HeaderProps) {
  const { locale, setLocale, t } = useI18n();
  const [activeNav, setActiveNav] = useState<NavId>("overview");
  const [activePanel, setActivePanel] = useState<PanelId | null>(null);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const notificationRef = useRef<HTMLDivElement>(null);
  const accountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handlePointerDown = (event: MouseEvent) => {
      const target = event.target as Node;
      if (activePanel && panelRef.current && !panelRef.current.contains(target)) {
        setActivePanel(null);
      }
      if (notificationsOpen && notificationRef.current && !notificationRef.current.contains(target)) {
        setNotificationsOpen(false);
      }
      if (accountOpen && accountRef.current && !accountRef.current.contains(target)) {
        setAccountOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActivePanel(null);
        setNotificationsOpen(false);
        setAccountOpen(false);
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [accountOpen, activePanel, notificationsOpen]);

  const navItems = [
    { icon: LayoutDashboard, id: "overview", label: t("nav.overview") },
    { icon: ClipboardList, id: "policies", label: t("nav.policies") },
    { icon: ScrollText, id: "audit", label: t("nav.audit") },
    { icon: PlugZap, id: "integrations", label: t("nav.integrations") },
    { icon: Settings, id: "settings", label: t("nav.settings") },
  ] as const;

  const notifications = [
    { icon: ShieldAlert, key: "notifications.pendingApprovals", tone: "amber" },
    { icon: LockKeyhole, key: "notifications.criticalBlocked", tone: "red" },
    { icon: CheckCircle2, key: "notifications.gatewayReady", tone: "emerald" },
  ] as const;
  const accountName = t("account.name");
  const accountInitials = accountName
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((namePart) => namePart[0])
    .join("")
    .toUpperCase();

  const handleNavClick = (id: NavId) => {
    setActiveNav(id);
    setNotificationsOpen(false);
    setAccountOpen(false);

    if (id === "overview") {
      setActivePanel(null);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (id === "audit") {
      setActivePanel(null);
      const auditTrail = document.getElementById("audit-trail");
      auditTrail?.scrollIntoView({ behavior: "smooth", block: "center" });
      auditTrail?.classList.add("audit-strip-focus");
      window.setTimeout(() => auditTrail?.classList.remove("audit-strip-focus"), 1400);
      return;
    }

    setActivePanel((current) => (current === id ? null : id));
  };

  const currentPanel = activePanel ? panelContent[activePanel] : null;
  const PanelIcon = currentPanel?.icon;
  const activePanelNavLabel =
    activePanel === "policies" ? t("nav.policies") : activePanel === "integrations" ? t("nav.integrations") : t("nav.settings");

  return (
    <header className="app-header sticky top-0 z-40">
      <div className="app-header-inner mx-auto flex max-w-[1660px] items-center justify-between gap-4 px-4 py-3 lg:px-6">
        <button
          className="header-brand flex min-w-0 items-center gap-3 text-left"
          onClick={() => {
            setActivePanel(null);
            setNotificationsOpen(false);
            onShowLanding();
          }}
          type="button"
        >
          <img className="brand-mark h-12 w-12 object-contain" src="/brand/agent-firewall-logo.png" alt="" />
          <span className="min-w-0">
            <span className="block text-sm font-bold uppercase tracking-[0.08em] text-white">{t("app.title")}</span>
            <span className="block max-w-[420px] text-xs leading-4 text-slate-400">{t("app.subtitle")}</span>
          </span>
        </button>

        <nav className="command-nav hidden min-w-0 items-center gap-1 xl:flex" aria-label={t("nav.label")}>
          {navItems.map(({ icon: Icon, id, label }) => (
            <button
              aria-current={activeNav === id ? "page" : undefined}
              className={`command-nav-item ${activeNav === id ? "command-nav-item-active" : ""}`}
              key={id}
              onClick={() => handleNavClick(id)}
              type="button"
            >
              <Icon size={15} aria-hidden="true" />
              <span>{label}</span>
            </button>
          ))}
        </nav>

        <div className="header-actions flex items-center gap-2 sm:gap-3">
          <div className="hidden items-center gap-2 rounded-xl border border-emerald-300/20 bg-emerald-300/[0.08] px-3 py-2 text-xs font-semibold text-emerald-100 md:flex">
            <Activity size={14} aria-hidden="true" />
            <span>{t("app.version")}</span>
          </div>
          <button
            className="integration-pill hidden rounded-xl px-3 py-2 text-xs font-semibold text-slate-300 lg:flex"
            onClick={() => handleNavClick("integrations")}
            type="button"
          >
            <span aria-hidden="true" />
            {t("app.noExternalIntegrations")}
          </button>
          <label className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-xs text-slate-300">
            <Languages size={14} aria-hidden="true" />
            <span className="sr-only">{t("language.label")}</span>
            <select
              aria-label={t("language.label")}
              className="bg-transparent text-xs text-slate-200 outline-none"
              onChange={(event) => setLocale(event.target.value as SupportedLocale)}
              value={locale}
            >
              {supportedLocales.map((supportedLocale) => (
                <option className="bg-slate-950 text-slate-100" key={supportedLocale} value={supportedLocale}>
                  {t(`language.${supportedLocale}`)}
                </option>
              ))}
            </select>
          </label>
          <div className="relative hidden md:block" ref={notificationRef}>
            <button
              aria-expanded={notificationsOpen}
              aria-haspopup="dialog"
              className="alert-bell flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.035] text-slate-300"
              onClick={() => {
                setNotificationsOpen((current) => !current);
                setAccountOpen(false);
                setActivePanel(null);
              }}
              type="button"
              aria-label={t("nav.notifications")}
            >
              <Bell size={16} aria-hidden="true" />
              <span>3</span>
            </button>
            {notificationsOpen ? (
              <div className="notification-popover" role="dialog" aria-label={t("nav.notifications")}>
                <div className="flex items-center justify-between gap-3">
                  <strong>{t("notifications.title")}</strong>
                  <button
                    className="panel-close"
                    onClick={() => setNotificationsOpen(false)}
                    type="button"
                    aria-label={t("nav.closePanel")}
                  >
                    <X size={14} aria-hidden="true" />
                  </button>
                </div>
                <div className="mt-3 grid gap-2">
                  {notifications.map(({ icon: Icon, key, tone }) => (
                    <div className={`notification-item notification-item-${tone}`} key={key}>
                      <Icon size={15} aria-hidden="true" />
                      <span>{t(key)}</span>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
          <div className="relative hidden sm:block" ref={accountRef}>
            <button
              aria-expanded={accountOpen}
              aria-haspopup="dialog"
              className="user-orb flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-300/20 bg-cyan-300/[0.06] text-cyan-100"
              onClick={() => {
                setAccountOpen((current) => !current);
                setNotificationsOpen(false);
                setActivePanel(null);
              }}
              type="button"
              aria-label={t("account.label")}
            >
              <span>{accountInitials}</span>
              <i aria-hidden="true" />
            </button>
            {accountOpen ? (
              <div className="account-popover" role="dialog" aria-label={t("account.label")}>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="account-avatar">{accountInitials}</span>
                    <div>
                      <strong>{accountName}</strong>
                      <p>{t("account.role")}</p>
                    </div>
                  </div>
                  <button
                    className="panel-close"
                    onClick={() => setAccountOpen(false)}
                    type="button"
                    aria-label={t("nav.closePanel")}
                  >
                    <X size={14} aria-hidden="true" />
                  </button>
                </div>
                <div className="mt-3 grid gap-2">
                  <div className="account-row">
                    <ShieldCheck size={15} aria-hidden="true" />
                    <span>{t("account.workspace")}</span>
                  </div>
                  <div className="account-row">
                    <Activity size={15} aria-hidden="true" />
                    <span>{t("account.session")}</span>
                  </div>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </div>

      {currentPanel && PanelIcon ? (
        <div className="nav-drawer" ref={panelRef} role="dialog" aria-label={t(currentPanel.title)}>
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="nav-drawer-icon">
                <PanelIcon size={18} aria-hidden="true" />
              </span>
              <div>
                <p className="section-kicker">{activePanelNavLabel}</p>
                <h2>{t(currentPanel.title)}</h2>
              </div>
            </div>
            <button className="panel-close" onClick={() => setActivePanel(null)} type="button" aria-label={t("nav.closePanel")}>
              <X size={16} aria-hidden="true" />
            </button>
          </div>
          <p className="nav-drawer-intro">{t(currentPanel.intro)}</p>
          <div className="mt-4 grid gap-2">
            {currentPanel.items.map((item) => (
              <div className="nav-drawer-row" key={item}>
                <CheckCircle2 size={15} aria-hidden="true" />
                <span>{t(item)}</span>
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </header>
  );
}

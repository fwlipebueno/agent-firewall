import type { ReactNode } from "react";
import { Header } from "./Header";

interface AppShellProps {
  children: ReactNode;
  onShowLanding: () => void;
}

export function AppShell({ children, onShowLanding }: AppShellProps) {
  return (
    <div className="app-stage min-h-screen text-slate-100">
      <Header onShowLanding={onShowLanding} />
      {children}
    </div>
  );
}

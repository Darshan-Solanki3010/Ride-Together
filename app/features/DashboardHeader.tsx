"use client";

import { Screen } from "./types";

type DashboardMode = "rider" | "passenger" | "profile" | "cars";
type Props = {
  menuOpen: boolean;
  dashboardMode: DashboardMode;
  setMenuOpen: (open: boolean) => void;
  setDashboardMode: (mode: DashboardMode) => void;
  setScreen: (screen: Screen) => void;
};

export default function DashboardHeader({ menuOpen, dashboardMode, setMenuOpen, setDashboardMode, setScreen }: Props) {
  return (
    <header className="dashboard-nav">
      <div className="dashboard-nav-start">
        <button className="hamburger" type="button" aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          <span /><span /><span />
        </button>
        <div className="brand"><span className="brand-mark">R</span>Ride Together</div>
      </div>
      {menuOpen && (
        <>
          <button className="menu-backdrop" type="button" aria-label="Close navigation menu" onClick={() => setMenuOpen(false)} />
          <nav className="hamburger-menu" aria-label="Dashboard navigation">
            <p className="eyebrow">Navigation</p>
            {([
              ["rider", "🚗", "Ride as Rider"],
              ["passenger", "👤", "Ride as Passenger"],
              ["profile", "⚙", "Profile"],
              ["cars", "🚘", "My Cars"],
            ] as const).map(([mode, icon, label]) => (
              <button key={mode} type="button" className={dashboardMode === mode ? "selected" : ""} onClick={() => { setDashboardMode(mode); setMenuOpen(false); }}>
                <span aria-hidden="true">{icon}</span> {label}
              </button>
            ))}
            <button type="button" className="menu-logout" onClick={() => { setMenuOpen(false); setScreen("login"); }}>
              <span aria-hidden="true">↪</span> Log out
            </button>
          </nav>
        </>
      )}
    </header>
  );
}

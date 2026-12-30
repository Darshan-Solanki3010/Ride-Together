"use client";

import { FormEvent, useState } from "react";

type Screen = "signup" | "otp" | "login" | "dashboard";
type RideTab = "upcoming" | "completed" | "rejected";

type Ride = {
  id: number;
  from: string;
  to: string;
  startTime: string;
  weekday: string;
};

const initialRides: Record<RideTab, Ride[]> = {
  upcoming: [
    { id: 1, from: "Ahmedabad", to: "Gandhinagar", startTime: "08:30", weekday: "Monday" },
    { id: 2, from: "Gandhinagar", to: "Ahmedabad", startTime: "18:00", weekday: "Friday" },
  ],
  completed: [
    { id: 3, from: "Ahmedabad", to: "Gandhinagar", startTime: "09:00", weekday: "Wednesday" },
  ],
  rejected: [
    { id: 4, from: "Gandhinagar", to: "Ahmedabad", startTime: "07:45", weekday: "Tuesday" },
  ],
};

const weekdays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const locations = ["Ahmedabad", "Gandhinagar"];

export default function Home() {
  const [screen, setScreen] = useState<Screen>("signup");
  const [formError, setFormError] = useState("");
  const [otp, setOtp] = useState("");
  const [activeTab, setActiveTab] = useState<RideTab>("upcoming");
  const [rides, setRides] = useState(initialRides);
  const [showRideModal, setShowRideModal] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [dashboardMode, setDashboardMode] = useState<"rider" | "passenger" | "profile">("rider");

  function submitSignup(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const fields = ["firstName", "lastName", "phone", "email", "password"] as const;
    const missingField = fields.find((field) => !String(data.get(field) ?? "").trim());

    if (missingField) {
      setFormError("Please complete every account field.");
      return;
    }

    const password = String(data.get("password"));
    if (password.length < 6) {
      setFormError("Password must contain at least 6 characters.");
      return;
    }

    setFormError("");
    setScreen("otp");
  }

  function verifyOtp(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (otp !== "1111") {
      setFormError("Invalid OTP. Use the demo OTP 1111.");
      return;
    }
    setFormError("");
    setScreen("dashboard");
  }

  function submitLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError("");
    setScreen("dashboard");
  }

  function addRide(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const from = String(data.get("from"));
    const to = String(data.get("to"));

    if (from === to) {
      setFormError("Starting point and destination must be different.");
      return;
    }

    setRides((current) => ({
      ...current,
      upcoming: [
        ...current.upcoming,
        {
          id: Date.now(),
          from,
          to,
          startTime: String(data.get("startTime")),
          weekday: String(data.get("weekday")),
        },
      ],
    }));
    setActiveTab("upcoming");
    setFormError("");
    setShowRideModal(false);
  }

  if (screen === "signup" || screen === "otp" || screen === "login") {
    return (
      <main className="auth-page">
        <section className="auth-brand">
          <div className="brand">
            <span className="brand-mark">R</span>
            Ride Together
          </div>
          <p className="eyebrow">Shared travel made simple</p>
          <h1>Better rides.<br />Better journeys.</h1>
          <p>Plan recurring rides, manage trip requests, and travel together.</p>
        </section>

        <section className="auth-card">
          {screen === "signup" && (
            <>
              <p className="eyebrow">Get started</p>
              <h2>Create account</h2>
              <p className="auth-subtitle">Enter your details to create a Ride Together account.</p>
              <form onSubmit={submitSignup} className="auth-form">
                <div className="field-row">
                  <label>
                    First name
                    <input name="firstName" autoComplete="given-name" required />
                  </label>
                  <label>
                    Last name
                    <input name="lastName" autoComplete="family-name" required />
                  </label>
                </div>
                <label>
                  Phone
                  <input name="phone" type="tel" autoComplete="tel" required />
                </label>
                <label>
                  Email
                  <input name="email" type="email" autoComplete="email" required />
                </label>
                <label>
                  Password
                  <input name="password" type="password" minLength={6} autoComplete="new-password" required />
                </label>
                {formError && <p className="error">{formError}</p>}
                <button className="primary" type="submit">Continue</button>
              </form>
              <p className="switch-auth">Already have an account? <button type="button" onClick={() => setScreen("login")}>Log in</button></p>
            </>
          )}

          {screen === "otp" && (
            <>
              <p className="eyebrow">Verify account</p>
              <h2>Enter OTP</h2>
              <p className="auth-subtitle">Enter the 4-digit verification code sent to your phone.</p>
              <div className="demo-otp">Demo OTP: <strong>1111</strong></div>
              <form onSubmit={verifyOtp} className="auth-form">
                <label>
                  4-digit OTP
                  <input
                    value={otp}
                    onChange={(event) => setOtp(event.target.value.replace(/\D/g, "").slice(0, 4))}
                    inputMode="numeric"
                    pattern="[0-9]{4}"
                    maxLength={4}
                    autoComplete="one-time-code"
                    required
                  />
                </label>
                {formError && <p className="error">{formError}</p>}
                <button className="primary" type="submit">Verify and continue</button>
              </form>
              <p className="switch-auth"><button type="button" onClick={() => setScreen("signup")}>Back to account details</button></p>
            </>
          )}

          {screen === "login" && (
            <>
              <p className="eyebrow">Welcome back</p>
              <h2>Log in</h2>
              <p className="auth-subtitle">Enter your email and password to continue.</p>
              <form onSubmit={submitLogin} className="auth-form">
                <label>
                  Email
                  <input name="email" type="email" autoComplete="email" required />
                </label>
                <label>
                  Password
                  <input name="password" type="password" autoComplete="current-password" required />
                </label>
                {formError && <p className="error">{formError}</p>}
                <button className="primary" type="submit">Log in</button>
              </form>
              <p className="switch-auth">New to Ride Together? <button type="button" onClick={() => setScreen("signup")}>Create account</button></p>
            </>
          )}
        </section>
      </main>
    );
  }

  return (
    <main className="dashboard">
      <header className="dashboard-nav">
        <div className="dashboard-nav-start">
          <button
            className="hamburger"
            type="button"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
            <span />
          </button>
          <div className="brand">
            <span className="brand-mark">R</span>
            Ride Together
          </div>
        </div>

        {menuOpen && (
          <>
            <button
              className="menu-backdrop"
              type="button"
              aria-label="Close navigation menu"
              onClick={() => setMenuOpen(false)}
            />
            <nav className="hamburger-menu" aria-label="Dashboard navigation">
              <p className="eyebrow">Navigation</p>
              <button
                type="button"
                className={dashboardMode === "rider" ? "selected" : ""}
                onClick={() => {
                  setDashboardMode("rider");
                  setMenuOpen(false);
                }}
              >
                <span aria-hidden="true">🚗</span> Ride as Rider
              </button>
              <button
                type="button"
                className={dashboardMode === "passenger" ? "selected" : ""}
                onClick={() => {
                  setDashboardMode("passenger");
                  setMenuOpen(false);
                }}
              >
                <span aria-hidden="true">👤</span> Ride as Passenger
              </button>
              <button
                type="button"
                className={dashboardMode === "profile" ? "selected" : ""}
                onClick={() => {
                  setDashboardMode("profile");
                  setMenuOpen(false);
                }}
              >
                <span aria-hidden="true">⚙</span> Profile
              </button>
              <button
                type="button"
                className="menu-logout"
                onClick={() => {
                  setMenuOpen(false);
                  setScreen("login");
                }}
              >
                <span aria-hidden="true">↪</span> Log out
              </button>
            </nav>
          </>
        )}
      </header>

      <section className="dashboard-content">
        {dashboardMode === "profile" && (
          <section className="profile-card">
            <p className="eyebrow">Account</p>
            <h2>Profile</h2>
            <p>Manage your Ride Together account details.</p>
            <div className="profile-details">
              <span><strong>Name</strong> Ride Together User</span>
              <span><strong>Email</strong> user@example.com</span>
              <span><strong>Phone</strong> +91 00000 00000</span>
            </div>
            <button type="button" className="secondary" onClick={() => setDashboardMode("rider")}>Back to rides</button>
          </section>
        )}
        {dashboardMode !== "profile" && (
          <>
            <div className="dashboard-heading">
              <div>
                <p className="eyebrow">{dashboardMode === "passenger" ? "Passenger view" : "Rider view"}</p>
                <h1>Ride dashboard</h1>
                <p>{dashboardMode === "passenger" ? "Find and manage rides as a passenger." : "Manage upcoming, completed, and rejected rides."}</p>
              </div>
              <button className="primary add-button" type="button" onClick={() => setShowRideModal(true)}>
                <span aria-hidden="true">＋</span> Add ride
              </button>
            </div>

            <div className="tabs" role="tablist" aria-label="Ride status">
              {(["upcoming", "completed", "rejected"] as RideTab[]).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab}
                  className={activeTab === tab ? "active" : ""}
                  onClick={() => setActiveTab(tab)}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                  <span>{rides[tab].length}</span>
                </button>
              ))}
            </div>

            <div className="ride-list" role="tabpanel">
              {rides[activeTab].length === 0 ? (
                <div className="empty-state">No rides in this category.</div>
              ) : (
                rides[activeTab].map((ride) => (
                  <article className="ride-card" key={ride.id}>
                    <div className="route-icon" aria-hidden="true">↗</div>
                    <div className="ride-route">
                      <h2>{ride.from} <span>→</span> {ride.to}</h2>
                      <p>{ride.weekday} · {ride.startTime}</p>
                    </div>
                    <span className={`ride-status ${activeTab}`}>{activeTab}</span>
                  </article>
                ))
              )}
            </div>
          </>
        )}
      </section>

      {showRideModal && (
        <div className="modal-backdrop" role="presentation" onMouseDown={() => setShowRideModal(false)}>
          <section
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="ride-modal-title"
            onMouseDown={(event) => event.stopPropagation()}
          >
            <div className="modal-heading">
              <div>
                <p className="eyebrow">New journey</p>
                <h2 id="ride-modal-title">Add ride</h2>
              </div>
              <button className="close-button" type="button" aria-label="Close" onClick={() => setShowRideModal(false)}>×</button>
            </div>

            <form onSubmit={addRide} className="ride-form">
              <div className="field-row">
                <label>
                  From
                  <select name="from" defaultValue="Ahmedabad" required>
                    {locations.map((location) => <option key={location}>{location}</option>)}
                  </select>
                </label>
                <label>
                  Destination
                  <select name="to" defaultValue="Gandhinagar" required>
                    {locations.map((location) => <option key={location}>{location}</option>)}
                  </select>
                </label>
              </div>
              <div className="field-row">
                <label>
                  Start time
                  <input name="startTime" type="time" required />
                </label>
                <label>
                  Week day
                  <select name="weekday" defaultValue="" required>
                    <option value="" disabled>Select day</option>
                    {weekdays.map((day) => <option key={day}>{day}</option>)}
                  </select>
                </label>
              </div>
              {formError && <p className="error">{formError}</p>}
              <div className="modal-actions">
                <button className="secondary" type="button" onClick={() => { setFormError(""); setShowRideModal(false); }}>Cancel</button>
                <button className="primary" type="submit">Add ride</button>
              </div>
            </form>
          </section>
        </div>
      )}
    </main>
  );
}

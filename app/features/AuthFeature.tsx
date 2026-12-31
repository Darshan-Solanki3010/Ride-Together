"use client";

import { FormEvent } from "react";
import { Screen } from "./types";

type Props = {
  screen: Screen;
  formError: string;
  otp: string;
  setOtp: (otp: string) => void;
  setScreen: (screen: Screen) => void;
  submitSignup: (event: FormEvent<HTMLFormElement>) => void;
  verifyOtp: (event: FormEvent<HTMLFormElement>) => void;
  submitLogin: (event: FormEvent<HTMLFormElement>) => void;
};

export default function AuthFeature({ screen, formError, otp, setOtp, setScreen, submitSignup, verifyOtp, submitLogin }: Props) {
  return (
    <main className="auth-page">
      <section className="auth-brand">
        <div className="brand"><span className="brand-mark">R</span>Ride Together</div>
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
                <label>First name<input name="firstName" autoComplete="given-name" required /></label>
                <label>Last name<input name="lastName" autoComplete="family-name" required /></label>
              </div>
              <label>Phone<input name="phone" type="tel" autoComplete="tel" required /></label>
              <label>Email<input name="email" type="email" autoComplete="email" required /></label>
              <label>Password<input name="password" type="password" minLength={6} autoComplete="new-password" required /></label>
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
              <label>4-digit OTP<input value={otp} onChange={(event) => setOtp(event.target.value.replace(/\D/g, "").slice(0, 4))} inputMode="numeric" pattern="[0-9]{4}" maxLength={4} autoComplete="one-time-code" required /></label>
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
              <label>Email<input name="email" type="email" autoComplete="email" required /></label>
              <label>Password<input name="password" type="password" autoComplete="current-password" required /></label>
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

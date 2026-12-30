# Ride Together

A responsive full-stack ride demo built with Next.js, React, and TypeScript.
The front-end includes account creation, static OTP verification, login, a
three-tab ride dashboard, and an Add Ride modal.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

Use demo OTP `1111` to complete account verification.

## Enable live AI matching

Copy `.env.example` to `.env.local`, set `OPENAI_API_KEY`, and optionally change
`OPENAI_MODEL`. Without a key, the app uses a local deterministic demo engine.

## Verify

```bash
npm run lint
npm run build
```

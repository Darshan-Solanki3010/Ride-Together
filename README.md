# Ride Together

A responsive full-stack AI ride-matching demo built with Next.js, React,
TypeScript, and a server-side API route.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Enable live AI matching

Copy `.env.example` to `.env.local`, set `OPENAI_API_KEY`, and optionally change
`OPENAI_MODEL`. Without a key, the app uses a local deterministic demo engine.

## Verify

```bash
npm run lint
npm run build
```

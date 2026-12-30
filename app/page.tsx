"use client";

import { FormEvent, useState } from "react";

type Match = {
  name: string;
  route: string;
  time: string;
  seats: number;
  score: number;
  note: string;
};

type Suggestion = {
  summary: string;
  matches: Match[];
  aiPowered: boolean;
};

const examples = [
  "I need a ride from Downtown to Airport tomorrow at 7 AM.",
  "Share a ride from Central Station to University this evening.",
];

export default function Home() {
  const [request, setRequest] = useState(examples[0]);
  const [result, setResult] = useState<Suggestion | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");
    setResult(null);

    try {
      const response = await fetch("/api/matches", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ request }),
      });
      const data = (await response.json()) as Suggestion & { error?: string };

      if (!response.ok) throw new Error(data.error || "Unable to find matches.");
      setResult(data);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main>
      <header className="nav">
        <a className="brand" href="#">
          <span className="brand-mark">R</span>
          Ride Together
        </a>
        <span className="demo-pill">AI demo</span>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Smart shared travel</p>
          <h1>Find your ride,<br />without the back-and-forth.</h1>
          <p className="intro">
            Describe your trip in plain language. Ride Together analyzes the route,
            timing, and available seats to suggest the best shared rides.
          </p>
        </div>

        <form className="planner" onSubmit={submit}>
          <label htmlFor="ride-request">Where are you going?</label>
          <textarea
            id="ride-request"
            value={request}
            onChange={(event) => setRequest(event.target.value)}
            placeholder="Example: A ride from Downtown to Airport tomorrow at 7 AM"
            minLength={8}
            maxLength={500}
            required
          />
          <div className="examples">
            {examples.map((example) => (
              <button
                key={example}
                type="button"
                onClick={() => setRequest(example)}
              >
                {example}
              </button>
            ))}
          </div>
          <button className="primary" type="submit" disabled={loading}>
            {loading ? "Finding rides..." : "Find matches"}
            <span aria-hidden="true">→</span>
          </button>
          {error && <p className="error">{error}</p>}
        </form>
      </section>

      {result && (
        <section className="results" aria-live="polite">
          <div className="results-heading">
            <div>
              <p className="eyebrow">Recommended matches</p>
              <h2>{result.summary}</h2>
            </div>
            <span className={result.aiPowered ? "status live" : "status"}>
              {result.aiPowered ? "AI powered" : "Demo engine"}
            </span>
          </div>

          <div className="cards">
            {result.matches.map((match) => (
              <article className="card" key={match.name}>
                <div className="card-top">
                  <div className="avatar">{match.name[0]}</div>
                  <div>
                    <h3>{match.name}</h3>
                    <p>{match.route}</p>
                  </div>
                  <strong>{match.score}% match</strong>
                </div>
                <div className="card-meta">
                  <span>🕘 {match.time}</span>
                  <span>💺 {match.seats} seats</span>
                </div>
                <p className="note">{match.note}</p>
                <button type="button">Request to join</button>
              </article>
            ))}
          </div>
        </section>
      )}

      <footer>
        <span>Ride Together · Full-stack AI demo</span>
        <span>Built with Next.js + TypeScript</span>
      </footer>
    </main>
  );
}

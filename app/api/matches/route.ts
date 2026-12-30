import { NextResponse } from "next/server";

type Match = {
  name: string;
  route: string;
  time: string;
  seats: number;
  score: number;
  note: string;
};

type MatchResponse = {
  summary: string;
  matches: Match[];
  aiPowered: boolean;
};

const rides: Match[] = [
  {
    name: "Aarav Shah",
    route: "Downtown → Airport",
    time: "Tomorrow, 7:00 AM",
    seats: 2,
    score: 96,
    note: "Same pickup area and nearly identical departure time.",
  },
  {
    name: "Maya Patel",
    route: "Central Station → Airport",
    time: "Tomorrow, 7:15 AM",
    seats: 1,
    score: 89,
    note: "Flexible pickup point with one seat available.",
  },
  {
    name: "Jordan Lee",
    route: "University → Airport",
    time: "Tomorrow, 7:30 AM",
    seats: 3,
    score: 82,
    note: "Nearby route and plenty of seats.",
  },
];

function demoMatches(request: string): MatchResponse {
  const lowerRequest = request.toLowerCase();
  const matches = lowerRequest.includes("university")
    ? [...rides].sort((a, b) => {
        const aUniversity = a.route.includes("University") ? 1 : 0;
        const bUniversity = b.route.includes("University") ? 1 : 0;
        return bUniversity - aUniversity || b.score - a.score;
      })
    : rides;

  return {
    summary: "We found 3 shared rides that fit your request.",
    matches,
    aiPowered: false,
  };
}

async function aiMatches(request: string): Promise<MatchResponse | null> {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) return null;

  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: process.env.OPENAI_MODEL || "gpt-4o-mini",
      response_format: { type: "json_object" },
      messages: [
        {
          role: "system",
          content:
            "You are a ride-matching assistant. Match the request against the supplied ride data and return JSON with summary, matches, and aiPowered=true. Keep scores from 0 to 100.",
        },
        {
          role: "user",
          content: `${request}\n\nAvailable rides:\n${JSON.stringify(rides)}`,
        },
      ],
    }),
  });

  if (!response.ok) return null;
  const payload = (await response.json()) as {
    choices?: Array<{ message?: { content?: string } }>;
  };
  const content = payload.choices?.[0]?.message?.content;
  if (!content) return null;

  const parsed = JSON.parse(content) as MatchResponse;
  return {
    summary: parsed.summary,
    matches: parsed.matches.slice(0, 3),
    aiPowered: true,
  };
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { request?: unknown };
    if (typeof body.request !== "string" || body.request.trim().length < 8) {
      return NextResponse.json(
        { error: "Please describe your trip in at least 8 characters." },
        { status: 400 },
      );
    }

    const cleanRequest = body.request.trim().slice(0, 500);
    const aiResult = await aiMatches(cleanRequest);
    return NextResponse.json(aiResult ?? demoMatches(cleanRequest));
  } catch (error) {
    console.error("Ride match request failed:", error);
    return NextResponse.json(
      { error: "Unable to find ride matches right now." },
      { status: 500 },
    );
  }
}

import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { question, answer } = await req.json();

    if (!answer || answer.length < 3) {
      return NextResponse.json({
        score: 0,
        feedback: "No valid answer provided",
      });
    }

    const prompt = `
Evaluate this interview answer.

Question: ${question}
Answer: ${answer}

Give:
1. Score (0-10)
2. Short feedback

Format:
score: X
feedback: text
`;

    const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "openai/gpt-4o-mini",
        messages: [{ role: "user", content: prompt }],
      }),
    });

    const data = await res.json();

    const text = data.choices?.[0]?.message?.content || "";

    const scoreMatch = text.match(/score:\s*(\d+)/i);
    const feedbackMatch = text.match(/feedback:\s*(.*)/i);

    return NextResponse.json({
      score: scoreMatch ? Number(scoreMatch[1]) : 0,
      feedback: feedbackMatch ? feedbackMatch[1] : "",
    });
  } catch {
    return NextResponse.json({ score: 0, feedback: "" });
  }
}

import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { role, experience } = await req.json();

    const prompt = `
Generate exactly 8 short interview questions.

Role: ${role}
Experience: ${experience} years

Rules:
- Each question must be 1–2 lines only
- No numbering (no Q1, Q2)
- No explanation text
- No intro or ending sentence

Return ONLY valid JSON:
{
  "questions": [
    "question 1",
    "question 2"
  ]
}
`;

    const response = await fetch(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "openai/gpt-3.5-turbo",
          messages: [{ role: "user", content: prompt }],
        }),
      },
    );

    const data = await response.json();

    let text = data.choices?.[0]?.message?.content || "{}";

    // ✅ CLEAN AI RESPONSE
    text = text.replace(/```json|```/g, "").trim();

    const parsed = JSON.parse(text);

    return NextResponse.json({
      success: true,
      questions: parsed.questions || [],
    });
  } catch (err) {
    console.error(err);
    return NextResponse.json({
      success: false,
      message: "AI failed",
    });
  }
}

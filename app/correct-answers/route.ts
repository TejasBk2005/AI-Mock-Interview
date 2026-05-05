import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { questions } = await req.json();

    const prompt = `
Give short, correct interview answers (2-3 lines each)

Questions:
${questions.join("\n")}

Return JSON:
{ "answers": ["ans1","ans2"] }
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

    let text = data.choices?.[0]?.message?.content || "";

    // 🧹 Clean JSON
    text = text.replace(/```json|```/g, "").trim();

    const parsed = JSON.parse(text);

    return NextResponse.json({ answers: parsed.answers || [] });
  } catch (err) {
    return NextResponse.json({ answers: [] });
  }
}

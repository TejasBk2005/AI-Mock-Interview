export async function POST(req: Request) {
  try {
    const { role, experience } = await req.json();

    const prompt = `
Generate minimum 8 short interview questions.

Role: ${role}
Experience: ${experience} years

Rules:
- Each question must be 1 to 2 lines only
- No numbering
- Simple and clear questions
`;

    const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
      },
      body: JSON.stringify({
        model: "deepseek/deepseek-chat",
        messages: [{ role: "user", content: prompt }],
        max_tokens: 300,
      }),
    });

    const data = await res.json();
    const text = data?.choices?.[0]?.message?.content;

    const questions = text
      ?.split("\n")
      .map((q: string) => q.trim())
      .filter((q: string) => q.length > 5);

    return Response.json({ success: true, questions });
  } catch {
    return Response.json({ success: false });
  }
}

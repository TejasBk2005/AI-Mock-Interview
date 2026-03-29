export async function POST(req: Request) {
  try {
    const { question, answer } = await req.json();

    const prompt = `
Evaluate this answer.

Question: ${question}
Answer: ${answer}

Return ONLY:
Score: number (0-10)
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
      }),
    });

    const data = await res.json();
    const text = data?.choices?.[0]?.message?.content;

    // ✅ extract number safely
    const match = text?.match(/\d+/);
    const score = match ? Number(match[0]) : 5;

    return Response.json({ score });
  } catch {
    return Response.json({ score: 5 });
  }
}

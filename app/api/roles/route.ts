export async function POST(req: Request) {
  try {
    const { input } = await req.json();

    const prompt = `
Suggest 5 job roles based on this input: "${input}"

Rules:
- Short role names only
- No numbering
- Each role in new line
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
        max_tokens: 100,
      }),
    });

    const data = await res.json();
    const text = data?.choices?.[0]?.message?.content;

    const roles = text
      ?.split("\n")
      .map((r: string) => r.trim())
      .filter((r: string) => r.length > 2);

    return Response.json({ roles });
  } catch {
    return Response.json({ roles: [] });
  }
}

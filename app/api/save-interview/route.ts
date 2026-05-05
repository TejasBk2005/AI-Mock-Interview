import { db } from "@/lib/db";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    await db.execute(
      `INSERT INTO interviews 
      (role, experience, questions, answers, scores, feedbacks, correctAnswers, score, duration)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        body.role,
        body.experience,
        JSON.stringify(body.questions),
        JSON.stringify(body.answers),
        JSON.stringify(body.scores),
        JSON.stringify(body.feedbacks),
        JSON.stringify(body.correctAnswers),
        body.score,
        body.duration,
      ],
    );

    return Response.json({ success: true });
  } catch (err) {
    return Response.json({ success: false });
  }
}

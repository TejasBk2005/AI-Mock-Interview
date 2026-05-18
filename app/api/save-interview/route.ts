import { NextResponse } from "next/server";
import mysql from "mysql2/promise";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const db = await mysql.createConnection({
      host: "localhost",
      user: "root",
      password: "root123",
      database: "ai_interview",
    });

    await db.execute(
      `INSERT INTO interviews (role, experience, questions, answers, score)
       VALUES (?, ?, ?, ?, ?)`,
      [
        body.role,
        body.experience,
        JSON.stringify(body.questions), // ✅ FIX
        JSON.stringify(body.answers), // ✅ FIX
        body.score,
      ],
    );

    await db.end();

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("SAVE ERROR:", err);
    return NextResponse.json({ success: false });
  }
}

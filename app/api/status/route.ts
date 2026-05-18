import { NextResponse } from "next/server";
import mysql from "mysql2/promise";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const db = await mysql.createConnection({
      host: "localhost",
      user: "root",
      password: "YOUR_PASSWORD",
      database: "ai_interview",
    });

    await db.execute(
      `INSERT INTO candidate_status (user_id, interview_id, status)
       VALUES (?, ?, ?)`,
      [body.user_id, body.interview_id, body.status],
    );

    await db.end();

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ success: false });
  }
}

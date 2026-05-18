import { NextResponse } from "next/server";
import mysql from "mysql2/promise";

export async function GET() {
  try {
    const db = await mysql.createConnection({
      host: "localhost",
      user: "root",
      password: "root123",
      database: "ai_interview",
    });

    // ✅ Count attended
    const [attended]: any = await db.execute(`
      SELECT COUNT(*) as total 
      FROM traffic_logs 
      WHERE event = 'INTERVIEW_STARTED'
    `);

    // ✅ Count completed
    const [completed]: any = await db.execute(`
      SELECT COUNT(*) as total 
      FROM traffic_logs 
      WHERE event = 'INTERVIEW_COMPLETED'
    `);

    await db.end();

    return NextResponse.json({
      attended: attended[0].total,
      completed: completed[0].total,
    });
  } catch (err) {
    console.error(err);
    return NextResponse.json({
      attended: 0,
      completed: 0,
      error: "DB error",
    });
  }
}

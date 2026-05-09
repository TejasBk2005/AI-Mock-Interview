import { NextResponse } from "next/server";
import mysql from "mysql2/promise";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    console.log("📥 Incoming Data:", body);

    const connection = await mysql.createConnection({
      host: "localhost",
      user: "root",
      password: "root123", // 🔥 PUT YOUR REAL PASSWORD
      database: "ai_interview",
    });

    const query = `
      INSERT INTO interviews 
      (role, experience, questions, answers, score) 
      VALUES (?, ?, ?, ?, ?)
    `;

    const values = [
      body.role || "Unknown",
      body.experience?.toString() || "0",
      JSON.stringify(body.questions || []),
      JSON.stringify(body.answers || []),
      Number(body.score) || 0,
    ];

    const [result] = await connection.execute(query, values);

    console.log("✅ Insert Success:", result);

    await connection.end();

    return NextResponse.json({ success: true });
  } catch (err: any) {
    console.error("❌ DB ERROR:", err);

    return NextResponse.json({
      success: false,
      error: err.message,
    });
  }
}

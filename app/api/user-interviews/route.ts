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

    const [rows]: any = await db.execute(
      "SELECT * FROM interviews ORDER BY id DESC",
    );

    await db.end();

    return NextResponse.json({
      success: true,
      data: rows || [],
    });
  } catch (err) {
    console.error("FETCH ERROR:", err);
    return NextResponse.json({
      success: false,
      data: [],
    });
  }
}

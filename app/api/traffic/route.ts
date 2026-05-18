import { NextResponse } from "next/server";
import mysql from "mysql2/promise";

export async function POST(req: Request) {
  try {
    const { event } = await req.json();

    const db = await mysql.createConnection({
      host: "localhost",
      user: "root",
      password: "root123",
      database: "ai_interview",
    });

    await db.execute("INSERT INTO traffic_logs (event) VALUES (?)", [event]);

    await db.end();

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("TRAFFIC ERROR:", err);
    return NextResponse.json({ success: false });
  }
}

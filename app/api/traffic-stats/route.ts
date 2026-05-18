import { NextResponse } from "next/server";
import mysql from "mysql2/promise";

export async function GET() {
  try {
    const conn = await mysql.createConnection({
      host: "localhost",
      user: "root",
      password: "root123",
      database: "ai_interview",
    });

    const [rows] = await conn.execute(`
      SELECT event, COUNT(*) as count
      FROM traffic_logs
      GROUP BY event
    `);

    await conn.end();

    return NextResponse.json({ success: true, data: rows });
  } catch (err: any) {
    console.error(err);
    return NextResponse.json({ success: false });
  }
}

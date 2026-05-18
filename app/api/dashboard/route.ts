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
      "SELECT event, COUNT(*) as count FROM traffic_logs GROUP BY event",
    );

    await db.end();

    let data = {
      visited: 0,
      started: 0,
      completed: 0,
      selected: 0,
      shortlisted: 0,
      rejected: 0,
    };

    rows.forEach((row: any) => {
      if (row.event === "VISITED") data.visited = row.count;
      if (row.event === "INTERVIEW_STARTED") data.started = row.count;
      if (row.event === "INTERVIEW_COMPLETED") data.completed = row.count;
      if (row.event === "SELECTED") data.selected = row.count;
      if (row.event === "SHORTLISTED") data.shortlisted = row.count;
      if (row.event === "REJECTED") data.rejected = row.count;
    });

    return NextResponse.json(data);
  } catch (err) {
    console.error("DASHBOARD ERROR:", err);
    return NextResponse.json({
      visited: 0,
      started: 0,
      completed: 0,
      selected: 0,
      shortlisted: 0,
      rejected: 0,
    });
  }
}

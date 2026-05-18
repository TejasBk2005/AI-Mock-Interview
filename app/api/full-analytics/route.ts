import { NextResponse } from "next/server";
import mysql from "mysql2/promise";

export async function GET() {
  try {
    const db = await mysql.createConnection({
      host: "localhost",
      user: "root",
      password: "YOUR_PASSWORD",
      database: "ai_interview",
    });

    const getCount = async (status: string) => {
      const [rows]: any = await db.execute(
        `SELECT COUNT(DISTINCT user_id) as total 
         FROM candidate_status WHERE status=?`,
        [status],
      );
      return rows[0].total;
    };

    const data = {
      visited: await getCount("VISITED"),
      attended: await getCount("ATTENDED"),
      completed: await getCount("COMPLETED"),
      shortlisted: await getCount("SHORTLISTED"),
      selected: await getCount("SELECTED"),
      rejected: await getCount("REJECTED"),
    };

    await db.end();

    return NextResponse.json(data);
  } catch (err) {
    console.error(err);
    return NextResponse.json({});
  }
}

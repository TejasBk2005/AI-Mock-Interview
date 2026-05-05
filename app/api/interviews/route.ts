import { db } from "@/lib/db";

export async function GET() {
  try {
    const [rows]: any = await db.execute(
      "SELECT * FROM interviews ORDER BY id DESC",
    );

    return Response.json({ data: rows || [] });
  } catch (err) {
    console.error("FETCH ERROR:", err);
    return Response.json({ data: [] });
  }
}

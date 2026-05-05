import { db } from "@/lib/db";

export async function POST(req: Request) {
  const { id } = await req.json();

  await db.query("DELETE FROM interviews WHERE id = ?", [id]);

  return Response.json({ success: true });
}

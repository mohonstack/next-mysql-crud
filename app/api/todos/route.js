import { db } from "../../../lib/db";

export const dynamic = "force-dynamic";

// Read
export async function GET() {
  const [rows] = await db.execute(
    "SELECT id, title, note, priority, completed, due_date AS due, created_at FROM todos ORDER BY completed ASC, id DESC"
  );
  return Response.json(rows);
}

// Create
export async function POST(req) {
  const { title, note = "", priority = "medium", due = null } = await req.json();
  if (!title?.trim())
    return Response.json({ error: "Give your task a title." }, { status: 400 });
  if (!["low", "medium", "high"].includes(priority))
    return Response.json({ error: "Unknown priority." }, { status: 400 });
  const [result] = await db.execute(
    "INSERT INTO todos (title, note, priority, due_date) VALUES (?, ?, ?, ?)",
    [title.trim(), note.trim(), priority, due || null]
  );
  return Response.json({ id: result.insertId }, { status: 201 });
}

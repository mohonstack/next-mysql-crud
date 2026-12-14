import { db } from "../../../../lib/db";

const ALLOWED = ["title", "note", "priority", "due", "completed"];

// Update (partial: send only the fields that changed)
export async function PATCH(req, { params }) {
  const { id } = await params;
  const body = await req.json();

  const fields = [];
  const values = [];
  for (const key of ALLOWED) {
    if (!(key in body)) continue;
    let value = body[key];
    if (key === "title") {
      if (!value?.trim())
        return Response.json({ error: "Give your task a title." }, { status: 400 });
      value = value.trim();
    }
    if (key === "note") value = (value || "").trim();
    if (key === "priority" && !["low", "medium", "high"].includes(value))
      return Response.json({ error: "Unknown priority." }, { status: 400 });
    if (key === "due") value = value || null;
    if (key === "completed") value = value ? 1 : 0;
    fields.push(`${key === "due" ? "due_date" : key} = ?`);
    values.push(value);
  }
  if (!fields.length)
    return Response.json({ error: "Nothing to update." }, { status: 400 });

  values.push(id);
  const [result] = await db.execute(
    `UPDATE todos SET ${fields.join(", ")} WHERE id = ?`,
    values
  );
  if (!result.affectedRows)
    return Response.json({ error: "Task not found." }, { status: 404 });
  return Response.json({ ok: true });
}

// Delete
export async function DELETE(req, { params }) {
  const { id } = await params;
  await db.execute("DELETE FROM todos WHERE id = ?", [id]);
  return Response.json({ ok: true });
}

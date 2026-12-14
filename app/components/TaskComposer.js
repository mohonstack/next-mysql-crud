"use client";
import { useState } from "react";

// Add-task form, shared by the home page and the /add route.
// Calls onAdded(todo) after the server confirms the insert.
export default function TaskComposer({ onAdded }) {
  const [form, setForm] = useState({ title: "", note: "", priority: "medium", due: "" });
  const [showNote, setShowNote] = useState(false);
  const [error, setError] = useState("");

  async function add(e) {
    e.preventDefault();
    if (!form.title.trim()) return;
    const body = { ...form, due: form.due || null };
    const res = await fetch("/api/todos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      return setError(data.error || "Could not add the task.");
    }
    const { id } = await res.json();
    setForm({ title: "", note: "", priority: "medium", due: "" });
    setShowNote(false);
    setError("");
    onAdded?.({ id, ...body, completed: 0 });
  }

  return (
    <>
      <form className="panel composer" id="composer" onSubmit={add}>
        <div className="composer-main">
          <input
            className="field"
            aria-label="Task title"
            placeholder="What needs doing?"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />
          <button className="btn-primary" type="submit">
            Add task
          </button>
        </div>
        <div className="composer-tools">
          <div className="seg" role="group" aria-label="Priority">
            {["low", "medium", "high"].map((p) => (
              <button
                key={p}
                type="button"
                className={form.priority === p ? "on" : ""}
                onClick={() => setForm({ ...form, priority: p })}
              >
                {p}
              </button>
            ))}
          </div>
          <input
            className="field date"
            aria-label="Due date"
            type="date"
            value={form.due}
            onChange={(e) => setForm({ ...form, due: e.target.value })}
          />
          <button type="button" className="ghost" onClick={() => setShowNote((v) => !v)}>
            {showNote ? "Hide note" : "+ Note"}
          </button>
        </div>
        {showNote && (
          <textarea
            className="field"
            aria-label="Note"
            placeholder="Add a detail…"
            rows={2}
            value={form.note}
            onChange={(e) => setForm({ ...form, note: e.target.value })}
          />
        )}
      </form>
      {error && (
        <div className="error-bar" role="alert">
          {error}
        </div>
      )}
    </>
  );
}

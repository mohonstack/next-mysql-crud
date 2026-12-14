"use client";
import { useEffect, useState } from "react";
import Celebration from "./Celebration";

const COLORS = ["#7c5cff", "#22d3ee", "#f472b6", "#fbbf24", "#34d399"];
const WIN_MSGS = ["Task Completed! 🎉", "Great Job!", "You crushed it! 🙌"];
const LABELS = { all: "All", active: "Active", done: "Done" };

function localToday() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

// 'YYYY-MM-DD' -> "Dec 14" (manual parse so no UTC timezone shift)
function fmtDue(due) {
  const [y, m, d] = due.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString(undefined, { month: "short", day: "numeric" });
}

function dueInfo(due, completed) {
  if (!due) return null;
  const today = localToday();
  if (due < today)
    return completed ? { label: fmtDue(due), cls: "" } : { label: "Overdue", cls: "overdue" };
  if (due === today) return { label: "Due today", cls: "soon" };
  return { label: fmtDue(due), cls: "" };
}

// particle burst at (x, y) — appended to <body>, self-removing
function burst(x, y, count = 16) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  for (let i = 0; i < count; i++) {
    const s = document.createElement("span");
    s.className = "confetti";
    const a = (Math.PI * 2 * i) / count + Math.random() * 0.6;
    const dist = 55 + Math.random() * 80;
    s.style.left = `${x}px`;
    s.style.top = `${y}px`;
    s.style.background = COLORS[i % COLORS.length];
    s.style.setProperty("--tx", `${Math.cos(a) * dist}px`);
    s.style.setProperty("--ty", `${Math.sin(a) * dist}px`);
    s.style.setProperty("--rot", `${Math.random() * 720 - 360}deg`);
    s.style.animationDelay = `${Math.random() * 90}ms`;
    document.body.appendChild(s);
    setTimeout(() => s.remove(), 1000);
  }
}

// Stats + filters + task list. Owns all task data/ops.
// Bump `refreshKey` to refetch (e.g. after the composer adds a task).
export default function TaskBoard({ refreshKey = 0 }) {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("all");
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");
  const [leavingId, setLeavingId] = useState(null);
  const [celebration, setCelebration] = useState(null);

  async function load() {
    const res = await fetch("/api/todos");
    if (!res.ok) return setError("Could not load tasks. Check your MySQL settings.");
    setTodos(await res.json());
    setError("");
    setLoading(false);
  }

  useEffect(() => { load(); }, [refreshKey]); // eslint-disable-line react-hooks/exhaustive-deps

  async function patch(id, body) {
    const res = await fetch(`/api/todos/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setError(data.error || "Could not save. Check the server terminal.");
    }
    return res.ok;
  }

  async function toggle(t, e) {
    const done = !t.completed;
    const rect = e.currentTarget.getBoundingClientRect();
    setTodos((ts) => ts.map((x) => (x.id === t.id ? { ...x, completed: done ? 1 : 0 } : x)));
    const ok = await patch(t.id, { completed: done });
    if (!ok) {
      // roll back the optimistic flip
      setTodos((ts) => ts.map((x) => (x.id === t.id ? { ...x, completed: t.completed } : x)));
      return;
    }
    if (!done) return;
    // celebration fires only after the server confirms the completion
    burst(rect.left + rect.width / 2, rect.top + rect.height / 2);
    const allDone = todos.every((x) => x.id === t.id || x.completed);
    if (allDone)
      setTimeout(() => burst(window.innerWidth / 2, window.innerHeight / 3, 44), 220);
    setCelebration({
      key: Date.now(),
      msg: WIN_MSGS[Math.floor(Math.random() * WIN_MSGS.length)],
    });
  }

  async function saveEdit(e) {
    e.preventDefault();
    if (!editText.trim()) return;
    const ok = await patch(editingId, { title: editText.trim() });
    if (ok)
      setTodos((ts) => ts.map((x) => (x.id === editingId ? { ...x, title: editText.trim() } : x)));
    setEditingId(null);
  }

  async function remove(t) {
    setLeavingId(t.id);
    const res = await fetch(`/api/todos/${t.id}`, { method: "DELETE" });
    setTimeout(() => {
      if (res.ok) setTodos((ts) => ts.filter((x) => x.id !== t.id));
      else setError("Could not delete the task.");
      setLeavingId(null);
    }, 320);
  }

  async function clearDone() {
    const done = todos.filter((t) => t.completed);
    setTodos((ts) => ts.filter((t) => !t.completed));
    const results = await Promise.all(
      done.map((t) => fetch(`/api/todos/${t.id}`, { method: "DELETE" }))
    );
    if (results.some((r) => !r.ok)) setError("Some tasks could not be cleared.");
  }

  // 3D tilt: cursor position over a card drives rotateX/rotateY
  function onTilt(e) {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty("--rx", `${(-py * 8).toFixed(2)}deg`);
    el.style.setProperty("--ry", `${(px * 10).toFixed(2)}deg`);
  }
  function offTilt(e) {
    e.currentTarget.style.setProperty("--rx", "0deg");
    e.currentTarget.style.setProperty("--ry", "0deg");
  }

  const doneCount = todos.filter((t) => t.completed).length;
  const percent = todos.length ? Math.round((doneCount / todos.length) * 100) : 0;
  const counts = {
    all: todos.length,
    active: todos.length - doneCount,
    done: doneCount,
  };
  const filtered = todos.filter(
    (t) => filter === "all" || (filter === "active" ? !t.completed : t.completed)
  );

  return (
    <>
      <section className="panel stats">
        <div className="stats-row">
          <span>
            <strong>{doneCount}</strong> of <strong>{todos.length}</strong> done
          </span>
          <span className="percent">{percent}%</span>
        </div>
        <div
          className="progress"
          role="progressbar"
          aria-valuenow={percent}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <span style={{ width: `${percent}%` }} />
        </div>
        <div className="stats-sub">
          <span>{counts.active} remaining</span>
          {doneCount > 0 && (
            <button type="button" className="link" onClick={clearDone}>
              Clear completed
            </button>
          )}
        </div>
      </section>

      {error && (
        <div className="error-bar" role="alert">
          {error}
        </div>
      )}

      <nav className="filters" aria-label="Filter tasks">
        {Object.keys(LABELS).map((f) => (
          <button
            key={f}
            type="button"
            className={filter === f ? "on" : ""}
            onClick={() => setFilter(f)}
          >
            {LABELS[f]}
            <span className="count">{counts[f]}</span>
          </button>
        ))}
      </nav>

      <ul className="list" id="tasks">
        {loading
          ? [0, 1, 2].map((i) => <li key={i} className="skeleton" />)
          : filtered.map((t, i) => {
              const due = dueInfo(t.due, t.completed);
              return (
                <li
                  key={t.id}
                  className={"task-wrap" + (leavingId === t.id ? " leaving" : "")}
                  style={{ animationDelay: `${Math.min(i, 8) * 45}ms` }}
                >
                  <div
                    className={"task" + (t.completed ? " done" : "")}
                    onMouseMove={onTilt}
                    onMouseLeave={offTilt}
                  >
                    <button
                      type="button"
                      className="check"
                      aria-pressed={!!t.completed}
                      aria-label={t.completed ? "Mark as active" : "Mark as done"}
                      onClick={(e) => toggle(t, e)}
                    >
                      <span className="check-inner">
                        <span className="check-face check-front" />
                        <span className="check-face check-back">✓</span>
                      </span>
                    </button>

                    <div className="task-body">
                      {editingId === t.id ? (
                        <form className="edit-row" onSubmit={saveEdit}>
                          <input
                            className="field"
                            aria-label="Edit title"
                            value={editText}
                            autoFocus
                            onChange={(e) => setEditText(e.target.value)}
                          />
                          <button className="btn-primary sm" type="submit">
                            Save
                          </button>
                          <button
                            type="button"
                            className="ghost"
                            onClick={() => setEditingId(null)}
                          >
                            Cancel
                          </button>
                        </form>
                      ) : (
                        <>
                          <div className="task-top">
                            <span className="title">{t.title}</span>
                            <span className={"badge " + t.priority}>{t.priority}</span>
                            {due && <span className={"due " + due.cls}>{due.label}</span>}
                          </div>
                          {t.note && <p className="note">{t.note}</p>}
                        </>
                      )}
                    </div>

                    {editingId !== t.id && (
                      <div className="row-actions">
                        <button
                          type="button"
                          className="icon"
                          title="Edit"
                          aria-label={`Edit ${t.title}`}
                          onClick={() => {
                            setEditingId(t.id);
                            setEditText(t.title);
                          }}
                        >
                          ✎
                        </button>
                        <button
                          type="button"
                          className="icon danger"
                          title="Delete"
                          aria-label={`Delete ${t.title}`}
                          onClick={() => remove(t)}
                        >
                          ✕
                        </button>
                      </div>
                    )}
                  </div>
                </li>
              );
            })}
      </ul>

      {!loading && filtered.length === 0 && (
        <div className="empty">
          <div className="orb">{todos.length === 0 ? "🎯" : filter === "done" ? "🎉" : "☕"}</div>
          <p>
            {todos.length === 0
              ? "Nothing here yet — add your first task above."
              : filter === "done"
                ? "No finished tasks yet. Go check something off!"
                : "All clear. Enjoy the empty list."}
          </p>
        </div>
      )}

      <Celebration
        key={celebration?.key}
        data={celebration}
        onClose={() => setCelebration(null)}
      />
    </>
  );
}

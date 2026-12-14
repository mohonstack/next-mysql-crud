"use client";
import { useState } from "react";
import Link from "next/link";
import TaskComposer from "../components/TaskComposer";

export default function AddPage() {
  const [added, setAdded] = useState([]);

  return (
    <main className="app">
      <header className="page-head">
        <h1>
          Add a <span>Task</span>
        </h1>
        <p>Jot it down, pick a priority, set a due date — done.</p>
      </header>

      <TaskComposer onAdded={(t) => setAdded((ts) => [t, ...ts])} />

      {added.length > 0 && (
        <section className="panel recent">
          <div className="recent-head">
            <h2>Added just now</h2>
            <Link className="link" href="/tasks">
              View my tasks →
            </Link>
          </div>
          <ul className="recent-list">
            {added.map((t) => (
              <li key={t.id}>
                <span className="recent-dot" />
                <span className="recent-title">{t.title}</span>
                <span className={"badge " + t.priority}>{t.priority}</span>
                {t.due && <span className="due">due {t.due.slice(5).replace("-", "/")}</span>}
              </li>
            ))}
          </ul>
        </section>
      )}

      <p className="route-hint">
        Finished here? <Link href="/tasks">See everything on your board →</Link>
      </p>
    </main>
  );
}

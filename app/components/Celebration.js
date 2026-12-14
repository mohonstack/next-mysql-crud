"use client";
import { useEffect, useMemo, useRef } from "react";

// One celebration per completed task: auto-hides after 2.8s, click/Esc to dismiss.
// State lives in the page (in-memory only), so refreshing never re-triggers it.
export default function Celebration({ data, onClose }) {
  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  useEffect(() => {
    if (!data) return;
    const t = setTimeout(() => closeRef.current(), 2800);
    const esc = (e) => e.key === "Escape" && closeRef.current();
    window.addEventListener("keydown", esc);
    return () => {
      clearTimeout(t);
      window.removeEventListener("keydown", esc);
    };
  }, [data]);

  // Fresh confetti layout per trigger (remounted via key in the page)
  const pieces = useMemo(
    () =>
      Array.from({ length: 16 }, (_, i) => ({
        left: `${(i * 6.3 + 4) % 96}%`,
        delay: `${(i % 5) * 0.14}s`,
        duration: `${1.5 + (i % 4) * 0.3}s`,
        color: ["#7c5cff", "#22d3ee", "#f472b6", "#fbbf24", "#34d399"][i % 5],
        size: 6 + (i % 3) * 3,
        rot: (i % 2 ? 1 : -1) * (140 + i * 23),
      })),
    [data]
  );

  if (!data) return null;

  return (
    <div
      className="cel-overlay"
      onClick={onClose}
      role="status"
      aria-live="polite"
    >
      <div className="cel-card" onClick={(e) => e.stopPropagation()}>
        {pieces.map((p, i) => (
          <span
            key={i}
            className="cel-confetti"
            style={{
              left: p.left,
              background: p.color,
              width: p.size,
              height: p.size,
              animationDelay: p.delay,
              animationDuration: p.duration,
              "--rot": `${p.rot}deg`,
            }}
          />
        ))}

        <div className="cel-character" aria-hidden="true">
          <span className="cel-shadow" />
          <span className="cel-body">
            <span className="cel-hat" />
            <span className="cel-eye left" />
            <span className="cel-eye right" />
            <span className="cel-cheek left" />
            <span className="cel-cheek right" />
            <span className="cel-mouth" />
            <span className="cel-arm left" />
            <span className="cel-arm right" />
            <span className="cel-spark">✦</span>
          </span>
        </div>

        <h3 className="cel-title">{data.msg}</h3>
        <p className="cel-sub">Great job — keep the momentum going!</p>
        <button type="button" className="ghost" onClick={onClose}>
          Keep going
        </button>
      </div>
    </div>
  );
}

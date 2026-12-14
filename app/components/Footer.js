"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/add", label: "Add Task" },
  { href: "/tasks", label: "My Tasks" },
];
// Placeholder pages not built yet — kept as inert links until they exist
const USEFUL = ["About", "Contact", "Privacy Policy", "Terms"];
const SOCIALS = [
  {
    name: "GitHub",
    href: "#",
    d: "M12 2C6.48 2 2 6.58 2 12.23c0 4.51 2.87 8.34 6.84 9.69.5.1.68-.22.68-.49 0-.24-.01-.88-.01-1.72-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.62.07-.62 1 .07 1.53 1.06 1.53 1.06.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.3 9.3 0 0 1 12 6.93c.85 0 1.71.12 2.51.35 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.79-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.6.69.49A10.24 10.24 0 0 0 22 12.23C22 6.58 17.52 2 12 2z",
  },
  {
    name: "X",
    href: "#",
    d: "M18.9 2H22l-6.77 7.74L23.2 22h-6.24l-4.88-6.38L6.55 22H3.44l7.24-8.28L2.8 2h6.4l4.41 5.83L18.9 2zm-1.1 18.1h1.72L7.08 3.8H5.23L17.8 20.1z",
  },
  {
    name: "LinkedIn",
    href: "#",
    d: "M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.83v1.64h.05c.53-1 1.84-2.06 3.79-2.06 4.05 0 4.8 2.67 4.8 6.14V21h-4v-5.4c0-1.29-.02-2.95-1.8-2.95-1.8 0-2.08 1.4-2.08 2.85V21H9z",
  },
];

export default function Footer() {
  const [year, setYear] = useState(null);
  useEffect(() => {
    setYear(new Date().getFullYear()); // avoid hydration mismatch at year rollover
  }, []);

  function toTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <footer className="footer">
      <span className="footer-hairline" aria-hidden="true" />
      <div className="footer-grid">
        <div className="footer-brand">
          <a className="brand" href="/">
            <span className="brand-mark">✓</span>
            <span className="brand-name">
              Task<span>Flow</span>
            </span>
          </a>
          <p className="footer-desc">
            A tiny 3D to-do board backed by MySQL. Plan your day, crush your
            tasks, and celebrate every win.
          </p>
          <div className="footer-socials">
            {SOCIALS.map((s) => (
              <a
                key={s.name}
                className="social"
                href={s.href}
                aria-label={s.name}
                title={s.name}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d={s.d} />
                </svg>
              </a>
            ))}
          </div>
        </div>

        <nav className="footer-col" aria-label="Quick links">
          <h4>Quick Links</h4>
          {NAV.map((l) => (
            <Link key={l.label} href={l.href}>
              {l.label}
            </Link>
          ))}
        </nav>

        <nav className="footer-col" aria-label="Useful links">
          <h4>Company</h4>
          {USEFUL.map((label) => (
            <a key={label} href="#" title="Coming soon">
              {label}
            </a>
          ))}
        </nav>
      </div>

      <div className="footer-bottom">
        <span>
          © <span suppressHydrationWarning>{year ?? ""}</span> TaskFlow · All
          rights reserved
        </span>
        <span className="footer-made">Built with Next.js + MySQL</span>
        <button
          type="button"
          className="to-top"
          onClick={toTop}
          aria-label="Back to top"
          title="Back to top"
        >
          ↑
        </button>
      </div>
    </footer>
  );
}

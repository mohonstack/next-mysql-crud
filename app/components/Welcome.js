// Static welcome section: 3D floating checklist card + headline + CTA anchors
export default function Welcome() {
  return (
    <section className="welcome">
      <div className="welcome-copy">
        <span className="welcome-badge">✨ Plan it · Check it · Crush it</span>
        <h1>
          Welcome to <span>TaskFlow</span>
        </h1>
        <p className="welcome-sub">
          A delightfully 3D to-do board — set priorities, beat deadlines, and
          celebrate every task you crush.
        </p>
        <div className="welcome-actions">
          <a className="btn-primary" href="#composer">
            Add a task
          </a>
          <a className="ghost" href="#tasks">
            View my tasks
          </a>
        </div>
      </div>

      <div className="welcome-art" aria-hidden="true">
        <span className="art-glow" />
        <div className="art-stage">
          <div className="art-stack">
            <div className="art-tilt">
              <span className="art-card back two" />
              <span className="art-card back one" />
              <div className="art-card front">
                <div className="art-card-head">
                  <span className="art-dot" /> Today&apos;s wins
                  <span className="art-chip">2/3</span>
                </div>
                <div className="art-row done">
                  <span className="art-tick">✓</span>
                  <i className="art-line" style={{ width: "86%" }} />
                </div>
                <div className="art-row done">
                  <span className="art-tick">✓</span>
                  <i className="art-line" style={{ width: "62%" }} />
                </div>
                <div className="art-row">
                  <span className="art-tick empty" />
                  <i className="art-line" style={{ width: "74%" }} />
                </div>
              </div>
              <span className="art-float-badge">✓ On track</span>
            </div>
          </div>
        </div>
        <span className="art-orb o1" />
        <span className="art-orb o2" />
      </div>
    </section>
  );
}

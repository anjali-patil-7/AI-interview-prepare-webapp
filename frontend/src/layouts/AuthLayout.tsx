import { Link, Outlet } from "react-router-dom";

export default function AuthLayout() {
  return (
    <div className="auth-page">
      {/* ── Left decorative panel ── */}
      <div className="auth-panel-left">
        <div className="auth-panel-left-orb-1" />
        <div className="auth-panel-left-orb-2" />

        {/* Brand */}
        <Link to="/" className="auth-brand">
          <div className="auth-brand-icon">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"
                stroke="#3C4146" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
              />
            </svg>
          </div>
          PrepAI
        </Link>

        {/* Quote / hero copy */}
        <div className="auth-panel-left-content">
          <p className="auth-panel-quote">
            Practice like it's real.<br />
            <span>Land the job</span> you want.
          </p>
          <p className="auth-panel-sub">
            AI-generated questions, instant scoring, and progress tracking — everything
            you need to walk into any interview with confidence.
          </p>

          {/* Stats */}
          <div className="auth-panel-stats">
            {[
              { value: "10K+", label: "Active users" },
              { value: "95%", label: "Success rate" },
              { value: "500+", label: "Companies" },
            ].map((s) => (
              <div key={s.label}>
                <div className="auth-stat-value">{s.value}</div>
                <div className="auth-stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Right form panel ── */}
      <div className="auth-panel-right">
        <Outlet />
      </div>
    </div>
  );
}

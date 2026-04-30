import { useNavigate } from "react-router-dom";
import { motion, type Variants } from "framer-motion";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  }),
};

const stats = [
  { value: "10K+", label: "Active Users" },
  { value: "95%", label: "Success Rate" },
  { value: "500+", label: "Companies" },
];

export default function Hero() {
  const navigate = useNavigate();

  return (
    <section className="lp-hero" id="home">
      {/* Background blobs */}
      <div className="lp-hero-blob lp-hero-blob-1" />
      <div className="lp-hero-blob lp-hero-blob-2" />
      <div className="lp-hero-blob lp-hero-blob-3" />

      <div className="lp-container lp-hero-inner">
        {/* Left: Text */}
        <div className="lp-hero-text">
          <motion.div
            className="lp-hero-badge"
            custom={0}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
          >
            <span className="lp-badge-dot" />
            AI-Powered Interview Preparation
          </motion.div>

          <motion.h1
            className="lp-hero-title"
            custom={1}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
          >
            Master Interviews
            <br />
            <span className="lp-hero-gradient">in Days,</span>
            <br />
            Not Months
          </motion.h1>

          <motion.p
            className="lp-hero-subtitle"
            custom={2}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
          >
            AI-powered practice meets real coaching. Generate role-specific
            questions, get instant feedback, and track your progress to your
            dream job.
          </motion.p>

          <motion.div
            className="lp-hero-actions"
            custom={3}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
          >
            <button
              className="lp-btn lp-btn-primary lp-btn-lg"
              onClick={() => navigate("/signup")}
            >
              Start Free Practice
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <button className="lp-btn lp-btn-outline lp-btn-lg">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
                <path d="M10 8l6 4-6 4V8z" fill="currentColor" />
              </svg>
              Watch Demo
            </button>
          </motion.div>

          {/* Stats */}
          <motion.div
            className="lp-hero-stats"
            custom={4}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
          >
            {stats.map((s, i) => (
              <div key={i} className="lp-hero-stat">
                <span className="lp-stat-value">{s.value}</span>
                <span className="lp-stat-label">{s.label}</span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right: Mock Dashboard */}
        <motion.div
          className="lp-hero-visual"
          initial={{ opacity: 0, x: 48, scale: 0.96 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="lp-mock-dashboard">
            {/* Top bar */}
            <div className="lp-mock-bar">
              <div className="lp-mock-dots">
                <span className="lp-dot lp-dot-red" />
                <span className="lp-dot lp-dot-yellow" />
                <span className="lp-dot lp-dot-green" />
              </div>
              <div className="lp-mock-title">PrepAI Dashboard</div>
            </div>

            {/* Question card */}
            <div className="lp-mock-body">
              <div className="lp-mock-section-label">📋 Current Question</div>
              <div className="lp-mock-question">
                "Tell me about a time you handled a technical challenge under pressure."
              </div>

              {/* Timer */}
              <div className="lp-mock-meta">
                <div className="lp-mock-timer">
                  <span className="lp-timer-dot" />
                  <span>02:34 remaining</span>
                </div>
                <div className="lp-mock-badge">STAR Method</div>
              </div>

              {/* Answer box */}
              <div className="lp-mock-answer-box">
                <div className="lp-mock-typing">
                  In my previous role, I was tasked with...
                  <span className="lp-cursor">|</span>
                </div>
              </div>

              {/* Scores */}
              <div className="lp-mock-scores">
                <div className="lp-mock-section-label">🤖 AI Feedback</div>
                {[
                  { label: "Clarity", pct: 88, color: "var(--c-gold)" },
                  { label: "Relevance", pct: 92, color: "var(--c-success)" },
                  { label: "Confidence", pct: 76, color: "var(--c-gold-dark)" },
                ].map((s) => (
                  <div key={s.label} className="lp-score-row">
                    <span className="lp-score-label">{s.label}</span>
                    <div className="lp-score-bar-bg">
                      <div
                        className="lp-score-bar-fill"
                        style={{ width: `${s.pct}%`, background: s.color }}
                      />
                    </div>
                    <span className="lp-score-pct">{s.pct}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Floating badges */}
          <motion.div
            className="lp-float-badge lp-float-badge-1"
            animate={{ y: [0, -8, 0] }}
            transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
          >
            <span>🎯</span> Score: 92/100
          </motion.div>
          <motion.div
            className="lp-float-badge lp-float-badge-2"
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut", delay: 0.5 }}
          >
            <span>⚡</span> Real-time feedback
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

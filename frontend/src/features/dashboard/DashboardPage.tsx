import { useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { motion, type Variants } from "framer-motion";

const dashboardFeatures = [
  {
    icon: "🤖",
    emoji: "🤖",
    title: "AI Interview Practice",
    desc: "Enter a job role and description to get AI-tailored interview questions instantly. Practice in real-time with smart feedback.",
    badge: "Active",
    path: "/dashboard/generate",
  },
  {
    icon: "📈",
    emoji: "📈",
    title: "Interview History",
    desc: "Review past interviews, monitor your generated questions, and continue practicing where you left off.",
    badge: "Active",
    path: "/dashboard/history",
  },
  {
    icon: "✍️",
    emoji: "✍️",
    title: "Answer & Get Feedback",
    desc: "Submit your answers and receive detailed AI scoring across clarity, relevance, and depth — with actionable improvement tips.",
    badge: "Coming Soon",
  },
  {
    icon: "📄",
    emoji: "📄",
    title: "Resume-Based Questions",
    desc: "Upload your resume to generate hyper-personalized questions tailored to your exact experience and skills.",
    badge: "Coming Soon",
  },
  {
    icon: "⏱️",
    emoji: "⏱️",
    title: "Timed Mock Interviews",
    desc: "Simulate real interview pressure with time-boxed sessions, realistic question banks, and difficulty levels.",
    badge: "Coming Soon",
  },
  {
    icon: "🏆",
    emoji: "🏆",
    title: "Performance Leaderboard",
    desc: "Compare your scores with peers, earn achievement badges, and stay motivated throughout your prep journey.",
    badge: "Coming Soon",
  },
];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function DashboardPage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const initials = user?.name
    ? user.name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2)
    : "U";

  const firstName = user?.name?.split(" ")[0] ?? "there";

  return (
    <div className="dashboard-root">
      {/* ── Navbar ── */}
      <nav className="dashboard-nav">
        <div className="dashboard-nav-inner">
          <div className="dashboard-brand">
            <div className="dashboard-brand-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"
                  stroke="#3C4146" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            PrepAI
          </div>

          <div className="dashboard-nav-right">
            <span className="dashboard-user-name">Hey, {firstName} 👋</span>
            <div className="user-avatar">{initials}</div>
            <button className="btn-logout" onClick={handleLogout}>Log out</button>
          </div>
        </div>
      </nav>

      {/* ── Content ── */}
      <div className="dashboard-content">

        {/* Welcome */}
        <motion.div
          className="dashboard-welcome"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="dashboard-welcome-eyebrow">
            ✦ Your Interview Workspace
          </div>
          <h1>
            Welcome back, <span style={{ color: "var(--c-gold-dark)" }}>{firstName}</span>
          </h1>
          <p>Your AI-powered interview prep suite is coming online. Here's what's rolling out.</p>
        </motion.div>

        {/* Stat bar */}
        <div className="dashboard-stats">
          {[
            { value: "0", label: "Sessions completed", gold: false },
            { value: "—", label: "Avg. score", gold: true },
            { value: "6", label: "Features incoming", gold: false },
          ].map((s, i) => (
            <motion.div
              key={s.label}
              className={`dashboard-stat-card ${s.gold ? "dashboard-stat-gold" : ""}`}
              custom={i}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
            >
              <div className="dashboard-stat-value">{s.value}</div>
              <div className="dashboard-stat-label">{s.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Feature cards */}
        <div className="coming-soon-grid">
          {dashboardFeatures.map((item, i) => (
            <motion.div
              key={item.title}
              className="coming-soon-card"
              custom={i}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              onClick={() => item.path && navigate(item.path)}
              style={{ cursor: item.path ? "pointer" : "default" }}
            >
              <span className={`coming-soon-ribbon ${item.badge === "Active" ? "badge-success" : ""}`}>
                {item.badge}
              </span>
              <div className="coming-soon-icon">{item.emoji}</div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

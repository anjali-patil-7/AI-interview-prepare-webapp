import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  index: number;
}

export function FeatureCard({ icon, title, description, index }: FeatureCardProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      className="lp-feature-card"
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.1, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6, boxShadow: "0 20px 48px rgba(201,162,39,0.18)" }}
    >
      <div className="lp-feature-icon">{icon}</div>
      <h3 className="lp-feature-title">{title}</h3>
      <p className="lp-feature-desc">{description}</p>
      <div className="lp-feature-arrow">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
          <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        Learn more
      </div>
    </motion.div>
  );
}

const features = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
        <path d="M12 2a10 10 0 110 20A10 10 0 0112 2z" stroke="white" strokeWidth="1.5" />
        <path d="M8 12h8M12 8v8" stroke="white" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
    title: "AI Answer Evaluation",
    description:
      "Submit your answer and receive instant AI-powered scoring across clarity, relevance, and depth — with actionable improvement tips.",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
        <rect x="3" y="3" width="18" height="18" rx="3" stroke="white" strokeWidth="1.5" />
        <path d="M7 8h10M7 12h6M7 16h8" stroke="white" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
    title: "Resume-Based Questions",
    description:
      "Upload your resume and get hyper-personalized interview questions generated from your exact experience and skills.",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
        <path d="M3 18l4-8 4 4 4-6 4 10" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="7" cy="10" r="1.5" fill="white" />
        <circle cx="11" cy="14" r="1.5" fill="white" />
        <circle cx="15" cy="8" r="1.5" fill="white" />
      </svg>
    ),
    title: "Performance Analytics",
    description:
      "Track your progress over time with detailed score charts, weakness heat maps, and interview-by-interview comparison.",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="9" stroke="white" strokeWidth="1.5" />
        <path d="M12 7v5l3 3" stroke="white" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
    title: "Real Interview Modes",
    description:
      "Practice with realistic time pressure, video prompts, and behavioral or technical question banks across 50+ job roles.",
  },
];

export default function Features() {
  const headerRef = useRef(null);
  const isInView = useInView(headerRef, { once: true, margin: "-80px" });

  return (
    <section className="lp-features" id="features">
      <div className="lp-container">
        <motion.div
          ref={headerRef}
          className="lp-section-header"
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="lp-section-tag">Features</div>
          <h2 className="lp-section-title">
            Everything you need to{" "}
            <span className="lp-text-gradient">ace any interview</span>
          </h2>
          <p className="lp-section-subtitle">
            From AI question generation to real-time coaching — PrepAI gives you
            every advantage on interview day.
          </p>
        </motion.div>

        <div className="lp-features-grid">
          {features.map((f, i) => (
            <FeatureCard
              key={f.title}
              icon={f.icon}
              title={f.title}
              description={f.description}
              index={i}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

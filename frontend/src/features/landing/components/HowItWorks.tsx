import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const steps = [
  {
    number: "01",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
        <path d="M12 2a10 10 0 110 20A10 10 0 0112 2z" stroke="white" strokeWidth="1.5" />
        <path d="M12 7v5l3 3" stroke="white" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
    title: "Answer Questions",
    subtitle: "With Real-Time Timer",
    description:
      "Choose your job role, pick a difficulty, and start answering AI-generated questions under realistic time constraints — just like the real thing.",
    color: "#C9A227",
    tag: "Start practicing",
  },
  {
    number: "02",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
        <path d="M12 2a10 10 0 110 20A10 10 0 0112 2z" stroke="white" strokeWidth="1.5" />
        <path d="M8 12h8M12 8v8" stroke="white" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
    title: "Get AI Feedback",
    subtitle: "Instant & Detailed",
    description:
      "Receive comprehensive scoring across multiple dimensions — clarity, depth, structure — with specific suggestions on exactly how to improve each answer.",
    color: "#A8861E",
    tag: "Improve instantly",
  },
  {
    number: "03",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
        <path d="M3 18l4-8 4 4 4-6 4 10" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Track Improvement",
    subtitle: "Over Time",
    description:
      "Watch your scores climb with your personal analytics dashboard. Compare sessions, spot patterns, and walk into interviews with full confidence.",
    color: "#4A7C59",
    tag: "See your growth",
  },
];

export default function HowItWorks() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="lp-how" id="how-it-works">
      <div className="lp-container">
        <motion.div
          ref={ref}
          className="lp-section-header"
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="lp-section-tag">How It Works</div>
          <h2 className="lp-section-title">
            From zero to{" "}
            <span className="lp-text-gradient">interview-ready</span> in 3 steps
          </h2>
          <p className="lp-section-subtitle">
            A proven system trusted by 10,000+ developers worldwide.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="lp-timeline">
          {/* Connecting line (desktop) */}
          <div className="lp-timeline-line" />

          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              className="lp-timeline-step"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.15, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Step icon circle */}
              <div
                className="lp-step-icon"
                style={{ background: `linear-gradient(135deg, ${step.color}, ${step.color}cc)` }}
              >
                {step.icon}
              </div>

              {/* Step number */}
              <div className="lp-step-number" style={{ color: step.color }}>
                {step.number}
              </div>

              {/* Content */}
              <div className="lp-step-content">
                <div className="lp-step-tag" style={{ color: step.color, borderColor: `${step.color}33`, background: `${step.color}10` }}>
                  {step.tag}
                </div>
                <h3 className="lp-step-title">{step.title}</h3>
                <div className="lp-step-subtitle">{step.subtitle}</div>
                <p className="lp-step-desc">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

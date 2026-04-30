import { useNavigate } from "react-router-dom";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function CtaSection() {
  const navigate = useNavigate();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="lp-cta-section" id="pricing">
      <div className="lp-container">
        <motion.div
          ref={ref}
          className="lp-cta-card"
          initial={{ opacity: 0, y: 40, scale: 0.97 }}
          animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Background orbs */}
          <div className="lp-cta-orb lp-cta-orb-1" />
          <div className="lp-cta-orb lp-cta-orb-2" />

          <div className="lp-cta-badge">✨ Free to get started</div>

          <h2 className="lp-cta-title">
            Join <span className="lp-cta-title-accent">10K+ developers</span>
            <br />
            preparing smarter
          </h2>

          <p className="lp-cta-subtitle">
            No credit card required. Start practicing in 30 seconds. Land your
            dream job faster.
          </p>

          <div className="lp-cta-actions">
            <motion.button
              className="lp-btn lp-btn-primary lp-btn-lg"
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate("/signup")}
            >
              Start Free Practice
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </motion.button>
            <motion.button
              className="lp-btn lp-btn-ghost lp-btn-lg"
              whileHover={{ scale: 1.02, y: -1 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate("/login")}
              style={{ color: "rgba(255,255,255,0.75)", borderColor: "rgba(255,255,255,0.2)" }}
            >
              Log in
            </motion.button>
          </div>

          {/* Trust signals */}
          <div className="lp-cta-trust">
            {[
              "✓ No credit card needed",
              "✓ Cancel anytime",
              "✓ Free tier forever",
            ].map((t) => (
              <span key={t} className="lp-cta-trust-item">
                {t}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

import { useRef, useState, useEffect } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";

const testimonials = [
  {
    name: "Priya Sharma",
    role: "Software Engineer @ Google",
    avatar: "PS",
    avatarColor: "#C9A227",
    quote:
      "PrepAI helped me go from dreading interviews to genuinely enjoying them. The AI feedback was spot-on — it flagged exactly where my answers were vague and showed me how to fix them. Got my Google offer after 3 weeks!",
    rating: 5,
    company: "Google",
  },
  {
    name: "Marcus Johnson",
    role: "Frontend Developer @ Stripe",
    avatar: "MJ",
    avatarColor: "#3C4146",
    quote:
      "I'd bombed 4 interviews in a row before finding PrepAI. The resume-based question feature is insanely good — it literally knew what topics to drill me on. Landed a Stripe role in 6 weeks.",
    rating: 5,
    company: "Stripe",
  },
  {
    name: "Aisha Patel",
    role: "Data Scientist @ Meta",
    avatar: "AP",
    avatarColor: "#4A7C59",
    quote:
      "The performance analytics dashboard is a game changer. Being able to visually see how my scores improved week over week kept me motivated. PrepAI is the best interview prep tool I've ever used.",
    rating: 5,
    company: "Meta",
  },
];

function StarRating({ count }: { count: number }) {
  return (
    <div className="lp-stars">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill="var(--c-gold)">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [active, setActive] = useState(0);

  // Auto-slide
  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="lp-testimonials" id="testimonials">
      <div className="lp-container">
        <motion.div
          ref={ref}
          className="lp-section-header"
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="lp-section-tag">Testimonials</div>
          <h2 className="lp-section-title">
            Loved by <span className="lp-text-gradient">10K+ developers</span>
          </h2>
          <p className="lp-section-subtitle">
            Real results from real people who prepared smarter.
          </p>
        </motion.div>

        {/* Carousel */}
        <div className="lp-testimonial-carousel">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              className="lp-testimonial-card"
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -60 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <StarRating count={testimonials[active].rating} />
              <blockquote className="lp-testimonial-quote">
                "{testimonials[active].quote}"
              </blockquote>
              <div className="lp-testimonial-author">
                <div
                  className="lp-testimonial-avatar"
                  style={{ background: testimonials[active].avatarColor }}
                >
                  {testimonials[active].avatar}
                </div>
                <div>
                  <div className="lp-testimonial-name">
                    {testimonials[active].name}
                  </div>
                  <div className="lp-testimonial-role">
                    {testimonials[active].role}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Dots */}
          <div className="lp-carousel-dots">
            {testimonials.map((_, i) => (
              <button
                key={i}
                className={`lp-dot-btn ${i === active ? "active" : ""}`}
                onClick={() => setActive(i)}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>

          {/* Side cards (desktop) */}
          <div className="lp-testimonial-side-cards">
            {testimonials.map((t, i) => (
              <motion.div
                key={i}
                className={`lp-side-card ${i === active ? "lp-side-card-active" : ""}`}
                onClick={() => setActive(i)}
                whileHover={{ scale: 1.02 }}
              >
                <div
                  className="lp-testimonial-avatar lp-avatar-sm"
                  style={{ background: t.avatarColor }}
                >
                  {t.avatar}
                </div>
                <div>
                  <div className="lp-side-name">{t.name}</div>
                  <div className="lp-side-company">@ {t.company}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

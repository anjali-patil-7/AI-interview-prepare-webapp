import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { label: "Features", href: "#features" },
    { label: "How it Works", href: "#how-it-works" },
    { label: "Pricing", href: "#pricing" },
  ];

  const scrollTo = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      className="lp-nav"
      style={{
        background: scrolled
          ? "rgba(244,241,232,0.92)"
          : "rgba(244,241,232,0.6)",
        boxShadow: scrolled ? "0 1px 24px rgba(60,65,70,0.1)" : "none",
        borderBottom: scrolled ? "1px solid rgba(110,116,122,0.2)" : "1px solid transparent",
      }}
    >
      <div className="lp-container lp-nav-inner">
        {/* Logo */}
        <div className="lp-brand" onClick={() => navigate("/")}>
          <div className="lp-brand-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <span>PrepAI</span>
        </div>

        {/* Desktop Nav */}
        <div className="lp-nav-links">
          {links.map((l) => (
            <button key={l.label} className="lp-nav-link" onClick={() => scrollTo(l.href)}>
              {l.label}
            </button>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="lp-nav-actions">
          <button className="lp-btn lp-btn-ghost" onClick={() => navigate("/login")}>
            Log in
          </button>
          <button className="lp-btn lp-btn-primary" onClick={() => navigate("/signup")}>
            Get Started
          </button>
        </div>

        {/* Hamburger */}
        <button className="lp-hamburger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
          <span className={`lp-ham-line ${menuOpen ? "open-1" : ""}`} />
          <span className={`lp-ham-line ${menuOpen ? "open-2" : ""}`} />
          <span className={`lp-ham-line ${menuOpen ? "open-3" : ""}`} />
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="lp-mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
          >
            {links.map((l) => (
              <button key={l.label} className="lp-mobile-link" onClick={() => scrollTo(l.href)}>
                {l.label}
              </button>
            ))}
            <div className="lp-mobile-actions">
              <button className="lp-btn lp-btn-ghost lp-btn-full" onClick={() => { setMenuOpen(false); navigate("/login"); }}>
                Log in
              </button>
              <button className="lp-btn lp-btn-primary lp-btn-full" onClick={() => { setMenuOpen(false); navigate("/signup"); }}>
                Get Started Free
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

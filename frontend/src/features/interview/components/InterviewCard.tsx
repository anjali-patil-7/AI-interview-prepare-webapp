import { useState } from "react";
import type { QAItem } from "../../../types/interview.types";
import { motion, AnimatePresence } from "framer-motion";

interface InterviewCardProps {
  qa: QAItem;
  index: number;
}

export default function InterviewCard({ qa, index }: InterviewCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(`Q: ${qa.question}\n\nA: ${qa.answer}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const isLongAnswer = qa.answer.length > 200;

  return (
    <motion.div
      className="qa-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
    >
      <div className="qa-card-header">
        <h3 className="qa-question">
          <span className="qa-number">Q{index + 1}.</span> {qa.question}
        </h3>
        <button
          className="btn-icon copy-btn"
          onClick={handleCopy}
          aria-label="Copy Q&A"
          title="Copy to clipboard"
        >
          {copied ? "✓" : "📋"}
        </button>
      </div>

      <div className="qa-card-body">
        <AnimatePresence initial={false}>
          <motion.div
            className="qa-answer-container"
            animate={{
              height: isExpanded || !isLongAnswer ? "auto" : "100px",
            }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            <p className="qa-answer">{qa.answer}</p>
            {!isExpanded && isLongAnswer && <div className="fade-out-overlay" />}
          </motion.div>
        </AnimatePresence>

        {isLongAnswer && (
          <button
            className="btn-read-more"
            onClick={() => setIsExpanded(!isExpanded)}
          >
            {isExpanded ? "Show Less" : "Read More"}
          </button>
        )}
      </div>
    </motion.div>
  );
}

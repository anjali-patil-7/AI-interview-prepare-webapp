import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../../../store/store";
import { getInterviewsThunk, deleteInterviewThunk } from "../interviewSlice";
import InterviewCard from "../components/InterviewCard";
import { parseQAContent } from "../utils/parseQA";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";

export default function History() {
  const dispatch = useDispatch<AppDispatch>();
  const { interviews, loading, error } = useSelector(
    (state: RootState) => state.interview
  );
  const [selectedId, setSelectedId] = useState<string | null>(null);

  useEffect(() => {
    dispatch(getInterviewsThunk());
  }, [dispatch]);

  const handleDelete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (window.confirm("Are you sure you want to delete this interview?")) {
      dispatch(deleteInterviewThunk(id));
      if (selectedId === id) setSelectedId(null);
    }
  };

  const selectedInterview = interviews.find((i) => i._id === selectedId);
  const parsedQA = selectedInterview
    ? parseQAContent(selectedInterview.content)
    : [];

  return (
    <div className="interview-page">
      <div className="container">
        <Link to="/dashboard" className="btn-ghost" style={{ marginBottom: "24px", display: "inline-flex" }}>
          ← Back to Dashboard
        </Link>
      </div>
      <div className="interview-header">
        <h1>Interview History</h1>
        <p>Review and practice your past generated interview questions.</p>
      </div>

      <div className="interview-layout">
        <div className="interview-history-list">
          {loading && interviews.length === 0 ? (
            <div className="loading-skeleton">
              <div className="skeleton-pulse"></div>
              <p>Loading history...</p>
            </div>
          ) : error ? (
            <div className="auth-error">{error}</div>
          ) : interviews.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">🗂️</div>
              <h3>No history found</h3>
              <p>You haven't generated any interviews yet.</p>
            </div>
          ) : (
            <div className="history-cards">
              {interviews.map((interview) => (
                <div
                  key={interview._id}
                  className={`history-card ${
                    selectedId === interview._id ? "active" : ""
                  }`}
                  onClick={() => setSelectedId(interview._id)}
                >
                  <div className="history-card-content">
                    <h4>{interview.jobTitle}</h4>
                    <p className="date">
                      {new Date(interview.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <button
                    className="btn-icon delete-btn"
                    onClick={(e) => handleDelete(interview._id, e)}
                    title="Delete Interview"
                  >
                    🗑️
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="interview-results-section">
          <AnimatePresence mode="wait">
            {selectedInterview ? (
              <motion.div
                key={selectedInterview._id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="qa-grid"
              >
                <h2>{selectedInterview.jobTitle}</h2>
                <div className="history-description-badge">
                  {selectedInterview.description}
                </div>
                {parsedQA.map((qa, i) => (
                  <InterviewCard key={i} qa={qa} index={i} />
                ))}
              </motion.div>
            ) : (
              <div className="empty-state">
                <div className="empty-icon">👈</div>
                <h3>Select an interview</h3>
                <p>Click on an interview from the list to view its questions.</p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

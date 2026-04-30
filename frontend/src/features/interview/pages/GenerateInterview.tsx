import { useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../../../store/store";
import InterviewForm from "../components/InterviewForm";
import InterviewCard from "../components/InterviewCard";
import {
  generateInterviewThunk,
  clearCurrentInterview,
  clearInterviewError,
} from "../interviewSlice";
import type { GenerateInterviewFormData } from "../../../types/interview.types";
import { parseQAContent } from "../utils/parseQA";
import { Link } from "react-router-dom";

export default function GenerateInterview() {
  const dispatch = useDispatch<AppDispatch>();
  const { currentInterview, loading, error } = useSelector(
    (state: RootState) => state.interview
  );

  useEffect(() => {
    // Cleanup on unmount
    return () => {
      dispatch(clearCurrentInterview());
      dispatch(clearInterviewError());
    };
  }, [dispatch]);

  const handleSubmit = (data: GenerateInterviewFormData) => {
    dispatch(generateInterviewThunk(data));
  };

  const parsedQA = useMemo(() => {
    if (!currentInterview?.content) return [];
    return parseQAContent(currentInterview.content);
  }, [currentInterview?.content]);

  return (
    <div className="interview-page">
      <div className="container">
        <Link to="/dashboard" className="btn-ghost" style={{ marginBottom: "24px", display: "inline-flex" }}>
          ← Back to Dashboard
        </Link>
      </div>
      <div className="interview-header">
        <h1>Generate Interview</h1>
        <p>Enter a job role to automatically generate tailored questions.</p>
      </div>

      <div className="interview-layout">
        <div className="interview-form-section">
          <InterviewForm onSubmit={handleSubmit} loading={loading} />
          {error && <div className="auth-error form-error-banner">{error}</div>}
          
          {loading && (
            <div className="loading-skeleton">
              <div className="skeleton-pulse"></div>
              <p>AI is analyzing the role and crafting questions...</p>
            </div>
          )}
        </div>

        <div className="interview-results-section">
          {currentInterview && parsedQA.length > 0 ? (
            <div className="qa-grid">
              <h2>Generated Questions for {currentInterview.jobTitle}</h2>
              {parsedQA.map((qa, i) => (
                <InterviewCard key={i} qa={qa} index={i} />
              ))}
            </div>
          ) : !loading && !currentInterview ? (
            <div className="empty-state">
              <div className="empty-icon">📝</div>
              <h3>No generated questions yet</h3>
              <p>Fill out the form on the left to get started.</p>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}

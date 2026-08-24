import React from 'react';
import './ConfidenceCTA.css';

const ConfidenceCTA = () => {
  return (
    <section className="confidence-cta-section" aria-label="Give Your Child the Confidence to Succeed">
      <div className="confidence-cta-banner">
        {/* Left Column: Heading, Description & Buttons */}
        <div className="confidence-left-col">
          <h2 className="confidence-heading">
            <span>
              Give Your Child the <span className="confidence-purple-word">Confidence</span>
            </span>
            <span>to Succeed</span>
          </h2>

          <p className="confidence-description">
            Join thousands of parents who have transformed their child's
            educational journey. Our expert tutors provide personalised support
            to unlock potential.
          </p>

          <div className="confidence-buttons-group">
            <button
              type="button"
              className="confidence-btn-primary"
              aria-label="Explore Course"
            >
              Explore Course
            </button>

            <button
              type="button"
              className="confidence-btn-secondary"
              aria-label="Contact Us"
            >
              Contact Us
            </button>
          </div>
        </div>

        {/* Right Column: Statistics Widget Card */}
        <div className="confidence-right-col">
          <div className="confidence-stats-card">
            {/* Card Header: Title & Growth Trend Icon */}
            <div className="stats-card-header">
              <span className="stats-card-title">Students Supported</span>
              <span className="stats-trend-icon" aria-hidden="true">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#77279B"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
                  <polyline points="17 6 23 6 23 12" />
                </svg>
              </span>
            </div>

            {/* Divider */}
            <div className="stats-card-divider" />

            {/* Statistic Two Boxes */}
            <div className="stats-boxes-grid">
              {/* Maths Box */}
              <div className="stat-box stat-box-maths">
                <span className="stat-box-label">Maths GCSE</span>
                <span className="stat-box-value">250+</span>
              </div>

              {/* English Box */}
              <div className="stat-box stat-box-english">
                <span className="stat-box-label">English GCSE</span>
                <span className="stat-box-value">250+</span>
              </div>
            </div>

            {/* Progress Bar Section */}
            <div className="stats-progress-wrapper">
              <div className="stats-progress-track">
                <div className="stats-progress-fill" style={{ width: '75%' }} />
              </div>

              <div className="stats-progress-info">
                <span className="stats-progress-label">
                  Course Completed By Student
                </span>
                <span className="stats-progress-pct">75%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ConfidenceCTA;

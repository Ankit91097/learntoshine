import React, { useState } from 'react';
import { Link } from 'react-router';
import Navbar from '../../components/layout/Navbar/Navbar';
import Button from '../../components/common/Button/Button';
import LoginModal from '../../components/common/LoginModal/LoginModal';
import { AUTH_MODES } from '../../constants/authConstants';
import './PasswordResetSuccess.css';

const PasswordResetSuccess = () => {
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

  return (
    <div className="reset-success-page">
      {/* Top Navigation */}
      <Navbar onLoginClick={() => setIsLoginModalOpen(true)} />

      {/* Existing Login Modal Component */}
      <LoginModal
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
        initialMode={AUTH_MODES.LOGIN}
      />

      {/* Main Success Container */}
      <main className="reset-success-container">
        <div className="reset-success-card">
          {/* Success Checkmark Icon Badge */}
          <div className="reset-success-icon-badge" aria-hidden="true">
            <svg
              className="reset-success-icon"
              width="36"
              height="36"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#16a34a"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
              <polyline points="22 4 12 14.01 9 11.01" />
            </svg>
          </div>

          {/* Heading */}
          <h1 className="reset-success-title">Password Reset Successful</h1>

          {/* Supporting Message */}
          <p className="reset-success-message">
            Your password has been changed successfully. You can now log in with your new password.
          </p>

          {/* Action Buttons */}
          <div className="reset-success-actions">
            <Button
              variant="primary"
              className="reset-success-btn"
              onClick={() => setIsLoginModalOpen(true)}
              icon={
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
                  <polyline points="10 17 15 12 10 7" />
                  <line x1="15" y1="12" x2="3" y2="12" />
                </svg>
              }
            >
              Go to Login
            </Button>

            <Link to="/" className="reset-success-back-link">
              ← Back to Home
            </Link>
          </div>

          {/* Security Indicator */}
          <div className="reset-success-security">
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
            <span>Your account information is kept secure.</span>
          </div>
        </div>
      </main>

      {/* Bottom Wave Transition */}
      <div className="reset-success-wave" aria-hidden="true">
        <svg
          className="reset-wave-svg"
          width="100%"
          height="28"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern
              id="scallop-wave-reset"
              x="0"
              y="0"
              width="44"
              height="28"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 0 22 C 10 22, 10 4, 22 4 C 34 4, 34 22, 44 22 L 44 28 L 0 28 Z"
                fill="#FFFFFF"
              />
            </pattern>
          </defs>
          <rect width="100%" height="28" fill="url(#scallop-wave-reset)" />
        </svg>
      </div>
    </div>
  );
};

export default PasswordResetSuccess;

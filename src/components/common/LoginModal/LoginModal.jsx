import React, { useState, useEffect } from "react";
import loginBooksImg from "../../../assets/images/login-books.jpg";
import logoImg from "../../../assets/images/logo.png";
import { useAuth } from "../../../hooks/useAuth";
import { AUTH_MODES } from "../../../constants/authConstants";
import {
  validateLogin,
  validateRegister,
  validateForgotPassword,
} from "../../../validations/authValidation";
import "./LoginModal.css";

const LoginModal = ({ isOpen, onClose, initialMode = AUTH_MODES.LOGIN }) => {
  const {
    isAuthenticated,
    loading,
    error,
    verificationRequired,
    verificationData,
    resetSent,
    login,
    register,
    verify,
    forgotPassword,
    clearError,
    resetVerification,
    resetResetSent,
  } = useAuth();

  const [mode, setMode] = useState(initialMode);

  // Form Fields
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [verificationCode, setVerificationCode] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [validationErrors, setValidationErrors] = useState({});

  const resetFormState = () => {
    setFullName("");
    setEmail("");
    setPassword("");
    setConfirmPassword("");
    setVerificationCode("");
    setShowPassword(false);
    setValidationErrors({});
    clearError();
    resetResetSent();
  };

  // Reset and synchronize mode when modal opens or closes
  useEffect(() => {
    if (isOpen) {
      setMode(initialMode);
      resetFormState();
    } else {
      resetFormState();
    }
  }, [isOpen, initialMode]);

  // If verification is required by Wix, switch to verification mode
  useEffect(() => {
    if (verificationRequired) {
      setMode(AUTH_MODES.VERIFICATION);
    }
  }, [verificationRequired]);

  // If successfully authenticated, reset form & close modal
  useEffect(() => {
    if (isOpen && isAuthenticated) {
      resetFormState();
      onClose();
    }
  }, [isOpen, isAuthenticated, onClose]);

  // Close modal on Escape key press & lock body scroll
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        resetFormState();
        onClose();
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleClose = () => {
    resetFormState();
    onClose();
  };

  const handleSwitchMode = (newMode) => {
    setMode(newMode);
    setPassword("");
    setConfirmPassword("");
    setVerificationCode("");
    setShowPassword(false);
    setValidationErrors({});
    clearError();
    resetResetSent();
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    clearError();

    const { isValid, errors } = validateLogin({ email, password });
    if (!isValid) {
      setValidationErrors(errors);
      return;
    }
    setValidationErrors({});

    await login({ email, password });
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    clearError();

    const { isValid, errors } = validateRegister({
      fullName,
      email,
      password,
    });
    if (!isValid) {
      setValidationErrors(errors);
      return;
    }
    setValidationErrors({});

    await register({ fullName, email, password });
  };

  const handleForgotSubmit = async (e) => {
    e.preventDefault();
    clearError();

    const { isValid, errors } = validateForgotPassword(email);
    if (!isValid) {
      setValidationErrors(errors);
      return;
    }
    setValidationErrors({});

    await forgotPassword(email);
  };

  const handleVerifySubmit = async (e) => {
    e.preventDefault();
    clearError();

    if (!verificationCode.trim()) {
      setValidationErrors({
        verificationCode: "Please enter the verification code.",
      });
      return;
    }
    setValidationErrors({});

    await verify({
      code: verificationCode,
      sessionToken: verificationData?.sessionToken,
    });
  };

  return (
    <div className="login-modal-overlay" onClick={handleClose}>
      <div
        className="login-modal-container"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="login-modal-title"
      >
        {/* Floating Close Button */}
        <button
          type="button"
          className="login-modal-close-btn"
          onClick={handleClose}
          aria-label="Close modal"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#374151"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        <div className="login-modal-inner">
          {/* Left Column: Educational Image & Brand */}
          <div className="login-modal-left">
            <img
              src={loginBooksImg}
              alt="Education and books"
              className="login-modal-left-bg"
            />
            <div className="login-modal-left-overlay" />

            {/* Top Brand Card */}
            <div className="login-modal-brand-card">
              <img
                src={logoImg}
                alt="Learn to Shine"
                className="login-modal-brand-logo"
              />
              <span className="login-modal-brand-text">
                Learn to Shine Education Ltd
              </span>
            </div>

            {/* Bottom Text Content */}
            <div className="login-modal-left-content">
              <h2 className="login-modal-left-heading">
                Supporting your
                <br />
                child's <strong>GCSE</strong> learning
                <br />
                journey.
              </h2>
              <p className="login-modal-left-desc">
                Access comprehensive tracking, schedule
                <br />
                management, and expert resources.
              </p>
            </div>
          </div>

          {/* Right Column: Dynamic Auth Form */}
          <div className="login-modal-right">
            {/* Global Error Banner */}
            {error && (
              <div className="login-alert-error" role="alert">
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="8" x2="12" y2="12" />
                  <line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
                <span>{error}</span>
              </div>
            )}

            {/* ================= MODE: LOGIN ================= */}
            {mode === AUTH_MODES.LOGIN && (
              <>
                <h2 id="login-modal-title" className="login-form-title">
                  Welcome Back
                </h2>
                <p className="login-form-subtitle">
                  Log in to manage your bookings and access your course
                  information.
                </p>

                <form
                  className="login-form"
                  onSubmit={handleLoginSubmit}
                  noValidate
                  autoComplete="off"
                >
                  <div className="login-field-group">
                    <label htmlFor="login-email" className="login-field-label">
                      Email Address *
                    </label>
                    <input
                      id="login-email"
                      type="email"
                      className={`login-field-input ${validationErrors.email ? "has-error" : ""}`}
                      placeholder="Enter your email address"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (validationErrors.email)
                          setValidationErrors((prev) => ({
                            ...prev,
                            email: "",
                          }));
                      }}
                      disabled={loading}
                      autoComplete="off"
                    />
                    {validationErrors.email && (
                      <span className="login-field-error">
                        {validationErrors.email}
                      </span>
                    )}
                  </div>

                  <div className="login-field-group">
                    <label
                      htmlFor="login-password"
                      className="login-field-label"
                    >
                      Password *
                    </label>
                    <div className="login-password-wrapper">
                      <input
                        id="login-password"
                        type={showPassword ? "text" : "password"}
                        className={`login-field-input login-password-input ${validationErrors.password ? "has-error" : ""}`}
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => {
                          setPassword(e.target.value);
                          if (validationErrors.password)
                            setValidationErrors((prev) => ({
                              ...prev,
                              password: "",
                            }));
                        }}
                        disabled={loading}
                        autoComplete="new-password"
                      />
                      <button
                        type="button"
                        className="login-password-toggle-btn"
                        onClick={() => setShowPassword(!showPassword)}
                        aria-label={
                          showPassword ? "Hide password" : "Show password"
                        }
                        tabIndex="-1"
                      >
                        {showPassword ? (
                          <svg
                            width="18"
                            height="18"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
                            <line x1="1" y1="1" x2="23" y2="23" />
                          </svg>
                        ) : (
                          <svg
                            width="18"
                            height="18"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                            <circle cx="12" cy="12" r="3" />
                          </svg>
                        )}
                      </button>
                    </div>
                    {validationErrors.password && (
                      <span className="login-field-error">
                        {validationErrors.password}
                      </span>
                    )}
                  </div>

                  <div className="login-forgot-wrapper">
                    <button
                      type="button"
                      className="login-forgot-link"
                      onClick={() =>
                        handleSwitchMode(AUTH_MODES.FORGOT_PASSWORD)
                      }
                      disabled={loading}
                    >
                      Forgot password?
                    </button>
                  </div>

                  <button
                    type="submit"
                    className="login-submit-btn"
                    disabled={loading}
                  >
                    {loading ? (
                      <span className="login-btn-spinner" />
                    ) : (
                      <>
                        <span>Log In</span>
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <line x1="5" y1="12" x2="19" y2="12" />
                          <polyline points="12 5 19 12 12 19" />
                        </svg>
                      </>
                    )}
                  </button>

                  <div className="login-signup-prompt">
                    <span>Don't have an account? </span>
                    <button
                      type="button"
                      className="login-signup-link"
                      onClick={() => handleSwitchMode(AUTH_MODES.REGISTER)}
                      disabled={loading}
                    >
                      Create an Account
                    </button>
                  </div>

                  <div className="login-security-note">
                    <svg
                      width="13"
                      height="13"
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
                </form>
              </>
            )}

            {/* ================= MODE: REGISTER ================= */}
            {mode === AUTH_MODES.REGISTER && (
              <>
                <h2 id="login-modal-title" className="login-form-title">
                  Create Account
                </h2>
                <p className="login-form-subtitle">
                  Join Learn to Shine to manage courses and bookings.
                </p>

                <form
                  className="login-form"
                  onSubmit={handleRegisterSubmit}
                  noValidate
                  autoComplete="off"
                >
                  <div className="login-field-group">
                    <label htmlFor="reg-fullname" className="login-field-label">
                      Full Name *
                    </label>
                    <input
                      id="reg-fullname"
                      type="text"
                      className={`login-field-input ${validationErrors.fullName ? "has-error" : ""}`}
                      placeholder="Enter your full name"
                      value={fullName}
                      onChange={(e) => {
                        setFullName(e.target.value);
                        if (validationErrors.fullName)
                          setValidationErrors((prev) => ({
                            ...prev,
                            fullName: "",
                          }));
                      }}
                      disabled={loading}
                      autoComplete="off"
                    />
                    {validationErrors.fullName && (
                      <span className="login-field-error">
                        {validationErrors.fullName}
                      </span>
                    )}
                  </div>

                  <div className="login-field-group">
                    <label htmlFor="reg-email" className="login-field-label">
                      Email Address *
                    </label>
                    <input
                      id="reg-email"
                      type="email"
                      className={`login-field-input ${validationErrors.email ? "has-error" : ""}`}
                      placeholder="Enter your email address"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (validationErrors.email)
                          setValidationErrors((prev) => ({
                            ...prev,
                            email: "",
                          }));
                      }}
                      disabled={loading}
                      autoComplete="off"
                    />
                    {validationErrors.email && (
                      <span className="login-field-error">
                        {validationErrors.email}
                      </span>
                    )}
                  </div>

                  <div className="login-field-group">
                    <label htmlFor="reg-password" className="login-field-label">
                      Password *
                    </label>
                    <div className="login-password-wrapper">
                      <input
                        id="reg-password"
                        type={showPassword ? "text" : "password"}
                        className={`login-field-input login-password-input ${validationErrors.password ? "has-error" : ""}`}
                        placeholder="Create a password (min. 6 chars)"
                        value={password}
                        onChange={(e) => {
                          setPassword(e.target.value);
                          if (validationErrors.password)
                            setValidationErrors((prev) => ({
                              ...prev,
                              password: "",
                            }));
                        }}
                        disabled={loading}
                        autoComplete="new-password"
                      />
                      <button
                        type="button"
                        className="login-password-toggle-btn"
                        onClick={() => setShowPassword(!showPassword)}
                        aria-label={
                          showPassword ? "Hide password" : "Show password"
                        }
                        tabIndex="-1"
                      >
                        {showPassword ? (
                          <svg
                            width="18"
                            height="18"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
                            <line x1="1" y1="1" x2="23" y2="23" />
                          </svg>
                        ) : (
                          <svg
                            width="18"
                            height="18"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                            <circle cx="12" cy="12" r="3" />
                          </svg>
                        )}
                      </button>
                    </div>
                    {validationErrors.password && (
                      <span className="login-field-error">
                        {validationErrors.password}
                      </span>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="login-submit-btn"
                    disabled={loading}
                  >
                    {loading ? (
                      <span className="login-btn-spinner" />
                    ) : (
                      <>
                        <span>Create Account</span>
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <line x1="5" y1="12" x2="19" y2="12" />
                          <polyline points="12 5 19 12 12 19" />
                        </svg>
                      </>
                    )}
                  </button>

                  <div className="login-signup-prompt">
                    <span>Already have an account? </span>
                    <button
                      type="button"
                      className="login-signup-link"
                      onClick={() => handleSwitchMode(AUTH_MODES.LOGIN)}
                      disabled={loading}
                    >
                      Log In
                    </button>
                  </div>
                </form>
              </>
            )}

            {/* ================= MODE: FORGOT_PASSWORD ================= */}
            {mode === AUTH_MODES.FORGOT_PASSWORD && (
              <>
                <h2 id="login-modal-title" className="login-form-title">
                  Reset Password
                </h2>
                <p className="login-form-subtitle">
                  Enter your email address and we'll send you a password reset
                  link.
                </p>

                {resetSent ? (
                  <div className="login-success-box">
                    <svg
                      width="28"
                      height="28"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#16a34a"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                      <polyline points="22 4 12 14.01 9 11.01" />
                    </svg>
                    <p className="login-success-text">
                      Check your email! A password reset link has been sent to{" "}
                      <strong>{email}</strong>.
                    </p>
                    <button
                      type="button"
                      className="login-submit-btn"
                      onClick={() => handleSwitchMode(AUTH_MODES.LOGIN)}
                    >
                      Back to Log In
                    </button>
                  </div>
                ) : (
                  <form
                    className="login-form"
                    onSubmit={handleForgotSubmit}
                    noValidate
                  >
                    <div className="login-field-group">
                      <label
                        htmlFor="forgot-email"
                        className="login-field-label"
                      >
                        Email Address *
                      </label>
                      <input
                        id="forgot-email"
                        type="email"
                        className={`login-field-input ${validationErrors.email ? "has-error" : ""}`}
                        placeholder="Enter your email address"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (validationErrors.email)
                            setValidationErrors((prev) => ({
                              ...prev,
                              email: "",
                            }));
                        }}
                        disabled={loading}
                        autoComplete="email"
                      />
                      {validationErrors.email && (
                        <span className="login-field-error">
                          {validationErrors.email}
                        </span>
                      )}
                    </div>

                    <button
                      type="submit"
                      className="login-submit-btn"
                      disabled={loading}
                    >
                      {loading ? (
                        <span className="login-btn-spinner" />
                      ) : (
                        <span>Send Reset Link</span>
                      )}
                    </button>

                    <div className="login-signup-prompt">
                      <button
                        type="button"
                        className="login-signup-link"
                        onClick={() => handleSwitchMode(AUTH_MODES.LOGIN)}
                        disabled={loading}
                      >
                        ← Back to Log In
                      </button>
                    </div>
                  </form>
                )}
              </>
            )}

            {/* ================= MODE: VERIFICATION ================= */}
            {mode === AUTH_MODES.VERIFICATION && (
              <>
                <h2 id="login-modal-title" className="login-form-title">
                  Verify Your Email
                </h2>
                <p className="login-form-subtitle">
                  We've sent a verification code to{" "}
                  <strong>{verificationData?.email || email}</strong>. Please
                  enter it below.
                </p>

                <form
                  className="login-form"
                  onSubmit={handleVerifySubmit}
                  noValidate
                >
                  <div className="login-field-group">
                    <label htmlFor="verify-code" className="login-field-label">
                      Verification Code *
                    </label>
                    <input
                      id="verify-code"
                      type="text"
                      className={`login-field-input ${validationErrors.verificationCode ? "has-error" : ""}`}
                      placeholder="Enter verification code"
                      value={verificationCode}
                      onChange={(e) => {
                        setVerificationCode(e.target.value);
                        if (validationErrors.verificationCode)
                          setValidationErrors((prev) => ({
                            ...prev,
                            verificationCode: "",
                          }));
                      }}
                      disabled={loading}
                    />
                    {validationErrors.verificationCode && (
                      <span className="login-field-error">
                        {validationErrors.verificationCode}
                      </span>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="login-submit-btn"
                    disabled={loading}
                  >
                    {loading ? (
                      <span className="login-btn-spinner" />
                    ) : (
                      <span>Verify &amp; Continue</span>
                    )}
                  </button>

                  <div className="login-signup-prompt">
                    <button
                      type="button"
                      className="login-signup-link"
                      onClick={() => {
                        resetVerification();
                        handleSwitchMode(AUTH_MODES.LOGIN);
                      }}
                      disabled={loading}
                    >
                      ← Back to Log In
                    </button>
                  </div>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginModal;

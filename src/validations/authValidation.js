import { AUTH_ERROR_MESSAGES } from '../constants/authConstants';

/**
 * Validates email format.
 */
export const isValidEmail = (email) => {
  if (!email || typeof email !== 'string') return false;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email.trim());
};

/**
 * Validates login input fields.
 */
export const validateLogin = ({ email, password }) => {
  const errors = {};

  if (!email || !email.trim()) {
    errors.email = AUTH_ERROR_MESSAGES.EMAIL_REQUIRED;
  } else if (!isValidEmail(email)) {
    errors.email = AUTH_ERROR_MESSAGES.INVALID_EMAIL;
  }

  if (!password) {
    errors.password = AUTH_ERROR_MESSAGES.PASSWORD_REQUIRED;
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

/**
 * Validates registration input fields.
 */
export const validateRegister = ({ fullName, email, password, confirmPassword }) => {
  const errors = {};

  if (!fullName || !fullName.trim()) {
    errors.fullName = 'Full name is required.';
  }

  if (!email || !email.trim()) {
    errors.email = AUTH_ERROR_MESSAGES.EMAIL_REQUIRED;
  } else if (!isValidEmail(email)) {
    errors.email = AUTH_ERROR_MESSAGES.INVALID_EMAIL;
  }

  if (!password) {
    errors.password = AUTH_ERROR_MESSAGES.PASSWORD_REQUIRED;
  } else if (password.length < 6) {
    errors.password = AUTH_ERROR_MESSAGES.PASSWORD_TOO_SHORT;
  }

  if (confirmPassword && password !== confirmPassword) {
    errors.confirmPassword = AUTH_ERROR_MESSAGES.PASSWORDS_MUST_MATCH;
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

/**
 * Validates forgot password email input.
 */
export const validateForgotPassword = (email) => {
  const errors = {};

  if (!email || !email.trim()) {
    errors.email = AUTH_ERROR_MESSAGES.EMAIL_REQUIRED;
  } else if (!isValidEmail(email)) {
    errors.email = AUTH_ERROR_MESSAGES.INVALID_EMAIL;
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

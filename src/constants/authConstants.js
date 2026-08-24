export const AUTH_MODES = {
  LOGIN: "LOGIN",
  REGISTER: "REGISTER",
  FORGOT_PASSWORD: "FORGOT_PASSWORD",
  VERIFICATION: "VERIFICATION",
};

export const AUTH_STORAGE_KEYS = {
  WIX_TOKENS: "wix_oauth_tokens",
  OAUTH_REDIRECT_DATA: "wix_oauth_redirect_data",
};

export const AUTH_ERROR_MESSAGES = {
  DEFAULT: "Something went wrong. Please try again.",
  INVALID_CREDENTIALS: "Incorrect email or password.",
  EMAIL_ALREADY_EXISTS: "An account with this email already exists.",
  EMAIL_REQUIRED: "Email address is required.",
  INVALID_EMAIL: "Please enter a valid email address.",
  PASSWORD_REQUIRED: "Password is required.",
  PASSWORD_TOO_SHORT: "Password must be at least 6 characters.",
  PASSWORDS_MUST_MATCH: "Passwords do not match.",
  VERIFICATION_CODE_REQUIRED: "Verification code is required.",
  RESET_EMAIL_SENT: "Password reset link has been sent to your email.",
};

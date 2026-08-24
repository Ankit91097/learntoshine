import {
  wixClient,
  setStoredWixTokens,
  clearStoredWixTokens,
  getStoredWixTokens,
} from "./wixClient";
import { AUTH_ERROR_MESSAGES } from "../constants/authConstants";

/**
 * Maps technical Wix errors and error codes to clean, user-friendly messages.
 */
const formatAuthError = (error, errorCode) => {
  if (errorCode === "emailAlreadyExists") {
    return AUTH_ERROR_MESSAGES.EMAIL_ALREADY_EXISTS;
  }
  if (errorCode === "invalidEmail") {
    return AUTH_ERROR_MESSAGES.INVALID_EMAIL;
  }
  if (errorCode === "invalidPassword") {
    return "Password does not meet requirements.";
  }
  if (
    errorCode === "missingCaptchaToken" ||
    errorCode === "invalidCaptchaToken"
  ) {
    return "Security verification required. Please try again.";
  }

  if (!error) return AUTH_ERROR_MESSAGES.DEFAULT;
  const message = error.message || (typeof error === "string" ? error : "");

  if (
    message.toLowerCase().includes("already exists") ||
    message.toLowerCase().includes("email_already_exists") ||
    message.toLowerCase().includes("duplicate_email")
  ) {
    return AUTH_ERROR_MESSAGES.EMAIL_ALREADY_EXISTS;
  }
  if (
    message.toLowerCase().includes("invalid email or password") ||
    message.toLowerCase().includes("wrong password") ||
    message.toLowerCase().includes("invalid credentials")
  ) {
    return AUTH_ERROR_MESSAGES.INVALID_CREDENTIALS;
  }
  if (message.toLowerCase().includes("invalid email")) {
    return AUTH_ERROR_MESSAGES.INVALID_EMAIL;
  }
  if (
    message.toLowerCase().includes("network") ||
    message.toLowerCase().includes("fetch")
  ) {
    return "Network connection issue. Please check your internet and try again.";
  }

  return message || AUTH_ERROR_MESSAGES.DEFAULT;
};

export const authService = {
  /**
   * Logs in a member using Wix Headless Auth.
   */
  async login({ email, password }) {
    try {
      const response = await wixClient.auth.login({
        email: email.trim(),
        password,
      });

      const state = response.loginState || response.state;

      if (state === "SUCCESS") {
        const tokens = await wixClient.auth.getMemberTokensForDirectLogin(
          response.data.sessionToken,
        );
        wixClient.auth.setTokens(tokens);
        setStoredWixTokens(tokens);

        const memberResponse = await this.getCurrentMember();
        return {
          status: "SUCCESS",
          member: memberResponse?.member || null,
        };
      }

      if (
        state === "EMAIL_VERIFICATION_REQUIRED" ||
        state === "REQUIRE_EMAIL_VERIFICATION"
      ) {
        return {
          status: "VERIFICATION_REQUIRED",
          sessionToken:
            response.data?.sessionToken || response.data?.stateToken,
          email: email.trim(),
        };
      }

      if (state === "FAILURE") {
        throw new Error(formatAuthError(response.error, response.errorCode));
      }

      return { status: state, data: response.data };
    } catch (error) {
      throw new Error(formatAuthError(error));
    }
  },

  /**
   * Registers a new member using Wix Headless Auth.
   */
  async register({ fullName, email, password }) {
    try {
      const trimmedName = fullName?.trim() || "";
      const nameParts = trimmedName.split(" ");
      const firstName = nameParts[0] || trimmedName;
      const lastName = nameParts.slice(1).join(" ") || "";

      const response = await wixClient.auth.register({
        email: email.trim(),
        password,
        profile: {
          nickname: trimmedName,
          firstName,
          lastName,
        },
      });

      const state =
        response.loginState || response.registerState || response.state;

      if (state === "SUCCESS") {
        const sessionToken = response.data?.sessionToken;
        if (sessionToken) {
          const tokens =
            await wixClient.auth.getMemberTokensForDirectLogin(sessionToken);
          wixClient.auth.setTokens(tokens);
          setStoredWixTokens(tokens);
        }

        const memberResponse = await this.getCurrentMember();
        return {
          status: "SUCCESS",
          member: memberResponse?.member || null,
        };
      }

      if (
        state === "EMAIL_VERIFICATION_REQUIRED" ||
        state === "REQUIRE_EMAIL_VERIFICATION"
      ) {
        return {
          status: "VERIFICATION_REQUIRED",
          sessionToken:
            response.data?.sessionToken || response.data?.stateToken,
          email: email.trim(),
        };
      }

      if (
        state === "OWNER_APPROVAL_REQUIRED" ||
        state === "REQUIRE_OWNER_APPROVAL"
      ) {
        return {
          status: "OWNER_APPROVAL_REQUIRED",
          message:
            "Your registration is pending approval by the administrator.",
        };
      }

      if (state === "FAILURE") {
        throw new Error(formatAuthError(response.error, response.errorCode));
      }

      return { status: state, data: response.data };
    } catch (error) {
      throw new Error(formatAuthError(error));
    }
  },

  /**
   * Verifies an email verification code.
   */
  async verifyCode({ code, sessionToken }) {
    try {
      const response = await wixClient.auth.processVerification({
        verificationCode: code.trim(),
        sessionToken,
      });

      const state =
        response.loginState || response.registerState || response.state;

      if (state === "SUCCESS") {
        const tokenSource = response.data?.sessionToken || sessionToken;
        if (tokenSource) {
          const tokens =
            await wixClient.auth.getMemberTokensForDirectLogin(tokenSource);
          wixClient.auth.setTokens(tokens);
          setStoredWixTokens(tokens);
        }

        const memberResponse = await this.getCurrentMember();
        return {
          status: "SUCCESS",
          member: memberResponse?.member || null,
        };
      }

      if (state === "FAILURE") {
        throw new Error(formatAuthError(response.error, response.errorCode));
      }

      return { status: state };
    } catch (error) {
      throw new Error(formatAuthError(error));
    }
  },

  /**
   * Sends a password reset email via Wix.
   */
  async sendForgotPassword(email) {
    try {
      await wixClient.auth.sendPasswordResetEmail(
        email.trim(),
        window.location.origin,
      );
      return { success: true, message: AUTH_ERROR_MESSAGES.RESET_EMAIL_SENT };
    } catch (error) {
      throw new Error(formatAuthError(error));
    }
  },

  /**
   * Retrieves the current logged-in Wix member profile.
   */
  async getCurrentMember() {
    try {
      const isLoggedIn = wixClient.auth.loggedIn();
      if (!isLoggedIn) return { member: null };

      const response = await wixClient.members.getCurrentMember({
        fieldsets: ["FULL"],
      });
      return response;
    } catch (error) {
      console.warn("Could not fetch current member:", error);
      return { member: null };
    }
  },

  /**
   * Logs out the current member and clears persisted tokens.
   */
  async logout() {
    try {
      await wixClient.auth.logout(window.location.origin);
    } catch (error) {
      console.warn("Wix logout error (cleaning local state):", error);
    } finally {
      clearStoredWixTokens();
      wixClient.auth.setTokens(null);
    }
  },

  /**
   * Restores session on application startup.
   */
  async restoreSession() {
    try {
      const storedTokens = getStoredWixTokens();
      if (!storedTokens) {
        return null;
      }

      wixClient.auth.setTokens(storedTokens);
      const isLoggedIn = wixClient.auth.loggedIn();
      if (!isLoggedIn) {
        clearStoredWixTokens();
        return null;
      }

      const response = await this.getCurrentMember();
      return response?.member || null;
    } catch (error) {
      console.warn("Session restoration failed:", error);
      clearStoredWixTokens();
      return null;
    }
  },
};

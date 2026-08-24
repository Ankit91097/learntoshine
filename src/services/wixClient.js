import { createClient, OAuthStrategy } from '@wix/sdk';
import { members } from '@wix/members';
import { wixConfig } from '../config/wixConfig';
import { AUTH_STORAGE_KEYS } from '../constants/authConstants';

/**
 * Safely reads cached OAuth tokens from localStorage.
 */
export const getStoredWixTokens = () => {
  try {
    const raw = localStorage.getItem(AUTH_STORAGE_KEYS.WIX_TOKENS);
    return raw ? JSON.parse(raw) : null;
  } catch (error) {
    console.error('Error reading Wix tokens from storage:', error);
    return null;
  }
};

/**
 * Safely persists OAuth tokens to localStorage.
 */
export const setStoredWixTokens = (tokens) => {
  try {
    if (tokens) {
      localStorage.setItem(AUTH_STORAGE_KEYS.WIX_TOKENS, JSON.stringify(tokens));
    } else {
      localStorage.removeItem(AUTH_STORAGE_KEYS.WIX_TOKENS);
    }
  } catch (error) {
    console.error('Error saving Wix tokens to storage:', error);
  }
};

/**
 * Clears OAuth tokens from localStorage.
 */
export const clearStoredWixTokens = () => {
  try {
    localStorage.removeItem(AUTH_STORAGE_KEYS.WIX_TOKENS);
  } catch (error) {
    console.error('Error clearing Wix tokens:', error);
  }
};

/**
 * Centralized singleton Wix Headless Client instance.
 */
export const wixClient = createClient({
  modules: {
    members,
  },
  auth: OAuthStrategy({
    clientId: wixConfig.clientId,
    tokens: getStoredWixTokens(),
  }),
});

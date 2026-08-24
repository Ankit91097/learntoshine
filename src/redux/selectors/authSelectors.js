export const selectIsAuthenticated = (state) => state.auth.isAuthenticated;
export const selectCurrentMember = (state) => state.auth.member;
export const selectAuthLoading = (state) => state.auth.loading;
export const selectAuthInitialized = (state) => state.auth.authInitialized;
export const selectAuthError = (state) => state.auth.error;
export const selectVerificationRequired = (state) => state.auth.verificationRequired;
export const selectVerificationData = (state) => state.auth.verificationData;
export const selectResetSent = (state) => state.auth.resetSent;

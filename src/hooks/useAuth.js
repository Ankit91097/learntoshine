import { useSelector, useDispatch } from 'react-redux';
import { useCallback } from 'react';
import {
  selectIsAuthenticated,
  selectCurrentMember,
  selectAuthLoading,
  selectAuthInitialized,
  selectAuthError,
  selectVerificationRequired,
  selectVerificationData,
  selectResetSent,
} from '../redux/selectors/authSelectors';
import {
  loginUser,
  registerUser,
  verifyCode,
  sendForgotPassword,
  logoutUser,
  clearAuthError,
  resetVerificationState,
  resetForgotPasswordState,
} from '../redux/slices/authSlice';

export const useAuth = () => {
  const dispatch = useDispatch();

  const isAuthenticated = useSelector(selectIsAuthenticated);
  const member = useSelector(selectCurrentMember);
  const loading = useSelector(selectAuthLoading);
  const authInitialized = useSelector(selectAuthInitialized);
  const error = useSelector(selectAuthError);
  const verificationRequired = useSelector(selectVerificationRequired);
  const verificationData = useSelector(selectVerificationData);
  const resetSent = useSelector(selectResetSent);

  const login = useCallback(
    async ({ email, password }) => {
      const result = await dispatch(loginUser({ email, password }));
      return result;
    },
    [dispatch]
  );

  const register = useCallback(
    async ({ fullName, email, password }) => {
      const result = await dispatch(registerUser({ fullName, email, password }));
      return result;
    },
    [dispatch]
  );

  const verify = useCallback(
    async ({ code, sessionToken }) => {
      const result = await dispatch(verifyCode({ code, sessionToken }));
      return result;
    },
    [dispatch]
  );

  const forgotPassword = useCallback(
    async (email) => {
      const result = await dispatch(sendForgotPassword(email));
      return result;
    },
    [dispatch]
  );

  const logout = useCallback(async () => {
    const result = await dispatch(logoutUser());
    return result;
  }, [dispatch]);

  const clearError = useCallback(() => {
    dispatch(clearAuthError());
  }, [dispatch]);

  const resetVerification = useCallback(() => {
    dispatch(resetVerificationState());
  }, [dispatch]);

  const resetResetSent = useCallback(() => {
    dispatch(resetForgotPasswordState());
  }, [dispatch]);

  return {
    isAuthenticated,
    member,
    loading,
    authInitialized,
    error,
    verificationRequired,
    verificationData,
    resetSent,
    login,
    register,
    verify,
    forgotPassword,
    logout,
    clearError,
    resetVerification,
    resetResetSent,
  };
};

export default useAuth;

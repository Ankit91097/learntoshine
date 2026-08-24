import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { authService } from '../../services/authService';

/**
 * Async thunk to restore authentication session on app load.
 */
export const initAuthSession = createAsyncThunk(
  'auth/initAuthSession',
  async (_, { rejectWithValue }) => {
    try {
      const member = await authService.restoreSession();
      return member;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

/**
 * Async thunk for user login.
 */
export const loginUser = createAsyncThunk(
  'auth/loginUser',
  async ({ email, password }, { rejectWithValue }) => {
    try {
      const result = await authService.login({ email, password });
      return result;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

/**
 * Async thunk for user registration.
 */
export const registerUser = createAsyncThunk(
  'auth/registerUser',
  async ({ fullName, email, password }, { rejectWithValue }) => {
    try {
      const result = await authService.register({ fullName, email, password });
      return result;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

/**
 * Async thunk for code verification.
 */
export const verifyCode = createAsyncThunk(
  'auth/verifyCode',
  async ({ code, sessionToken }, { rejectWithValue }) => {
    try {
      const result = await authService.verifyCode({ code, sessionToken });
      return result;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

/**
 * Async thunk for forgot password.
 */
export const sendForgotPassword = createAsyncThunk(
  'auth/sendForgotPassword',
  async (email, { rejectWithValue }) => {
    try {
      const result = await authService.sendForgotPassword(email);
      return result;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

/**
 * Async thunk for user logout.
 */
export const logoutUser = createAsyncThunk(
  'auth/logoutUser',
  async () => {
    await authService.logout();
    return null;
  }
);

const initialState = {
  isAuthenticated: false,
  member: null,
  loading: false,
  authInitialized: false,
  error: null,
  verificationRequired: false,
  verificationData: null,
  resetSent: false,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    clearAuthError(state) {
      state.error = null;
    },
    resetVerificationState(state) {
      state.verificationRequired = false;
      state.verificationData = null;
    },
    resetForgotPasswordState(state) {
      state.resetSent = false;
    },
  },
  extraReducers: (builder) => {
    // initAuthSession
    builder
      .addCase(initAuthSession.pending, (state) => {
        state.loading = true;
      })
      .addCase(initAuthSession.fulfilled, (state, action) => {
        state.loading = false;
        state.authInitialized = true;
        state.member = action.payload;
        state.isAuthenticated = !!action.payload;
      })
      .addCase(initAuthSession.rejected, (state) => {
        state.loading = false;
        state.authInitialized = true;
        state.member = null;
        state.isAuthenticated = false;
      });

    // loginUser
    builder
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        if (action.payload.status === 'VERIFICATION_REQUIRED') {
          state.verificationRequired = true;
          state.verificationData = {
            sessionToken: action.payload.sessionToken,
            email: action.payload.email,
          };
        } else if (action.payload.status === 'SUCCESS') {
          state.isAuthenticated = true;
          state.member = action.payload.member;
          state.verificationRequired = false;
          state.verificationData = null;
          state.error = null;
        }
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Login failed. Please try again.';
      });

    // registerUser
    builder
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.loading = false;
        if (action.payload.status === 'VERIFICATION_REQUIRED') {
          state.verificationRequired = true;
          state.verificationData = {
            sessionToken: action.payload.sessionToken,
            email: action.payload.email,
          };
        } else if (action.payload.status === 'SUCCESS') {
          state.isAuthenticated = true;
          state.member = action.payload.member;
          state.verificationRequired = false;
          state.verificationData = null;
          state.error = null;
        }
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Registration failed. Please try again.';
      });

    // verifyCode
    builder
      .addCase(verifyCode.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(verifyCode.fulfilled, (state, action) => {
        state.loading = false;
        if (action.payload.status === 'SUCCESS') {
          state.isAuthenticated = true;
          state.member = action.payload.member;
          state.verificationRequired = false;
          state.verificationData = null;
          state.error = null;
        }
      })
      .addCase(verifyCode.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Verification failed. Please check the code.';
      });

    // sendForgotPassword
    builder
      .addCase(sendForgotPassword.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.resetSent = false;
      })
      .addCase(sendForgotPassword.fulfilled, (state) => {
        state.loading = false;
        state.resetSent = true;
        state.error = null;
      })
      .addCase(sendForgotPassword.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed to send reset link.';
        state.resetSent = false;
      });

    // logoutUser
    builder
      .addCase(logoutUser.pending, (state) => {
        state.loading = true;
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.loading = false;
        state.isAuthenticated = false;
        state.member = null;
        state.verificationRequired = false;
        state.verificationData = null;
        state.error = null;
      })
      .addCase(logoutUser.rejected, (state) => {
        state.loading = false;
        state.isAuthenticated = false;
        state.member = null;
      });
  },
});

export const { clearAuthError, resetVerificationState, resetForgotPasswordState } = authSlice.actions;
export default authSlice.reducer;

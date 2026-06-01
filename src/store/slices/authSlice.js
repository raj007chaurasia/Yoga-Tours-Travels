import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { API_BASE_URL } from '../../config/api';

const API_URL = `${API_BASE_URL}/auth`;

// Helper to handle API error parsing
const parseApiError = (err) => {
  if (err.response && err.response.data) {
    return err.response.data.message || err.response.data.error || 'Something went wrong';
  }
  return err.message || 'Something went wrong';
};

// Async Thunks
export const registerAdmin = createAsyncThunk(
  'auth/registerAdmin',
  async ({ name, email, password }, { rejectWithValue }) => {
    try {
      const response = await fetch(`${API_URL}/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || data.error || 'Registration failed');
      return data.data; // should return { email }
    } catch (err) {
      return rejectWithValue(parseApiError(err));
    }
  }
);

export const verifyRegisterOtp = createAsyncThunk(
  'auth/verifyRegisterOtp',
  async ({ email, otp }, { rejectWithValue }) => {
    try {
      const response = await fetch(`${API_URL}/register/verify-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, otp }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || data.error || 'OTP verification failed');
      
      // Save credentials in localStorage
      localStorage.setItem('yt_admin_token', data.data.token);
      localStorage.setItem('yt_admin_user', JSON.stringify(data.data.admin));
      return data.data; // contains { token, admin }
    } catch (err) {
      return rejectWithValue(parseApiError(err));
    }
  }
);

export const loginAdmin = createAsyncThunk(
  'auth/loginAdmin',
  async ({ email, password }, { rejectWithValue }) => {
    try {
      const response = await fetch(`${API_URL}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || data.error || 'Invalid credentials');
      
      localStorage.setItem('yt_admin_token', data.data.token);
      localStorage.setItem('yt_admin_user', JSON.stringify(data.data.admin));
      return data.data; // contains { token, admin }
    } catch (err) {
      return rejectWithValue(parseApiError(err));
    }
  }
);

export const forgotPasswordRequest = createAsyncThunk(
  'auth/forgotPasswordRequest',
  async ({ email }, { rejectWithValue }) => {
    try {
      const response = await fetch(`${API_URL}/forgot-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || data.error || 'Failed to send OTP');
      return data.data; // returns { email }
    } catch (err) {
      return rejectWithValue(parseApiError(err));
    }
  }
);

export const verifyForgotPasswordOtp = createAsyncThunk(
  'auth/verifyForgotPasswordOtp',
  async ({ email, otp }, { rejectWithValue }) => {
    try {
      const response = await fetch(`${API_URL}/forgot-password/verify-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, otp }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || data.error || 'Invalid OTP');
      return data.data; // returns { resetToken }
    } catch (err) {
      return rejectWithValue(parseApiError(err));
    }
  }
);

export const resetForgotPassword = createAsyncThunk(
  'auth/resetForgotPassword',
  async ({ resetToken, password }, { rejectWithValue }) => {
    try {
      const response = await fetch(`${API_URL}/forgot-password/reset`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ resetToken, password }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || data.error || 'Password reset failed');
      return data.data; // returns { email }
    } catch (err) {
      return rejectWithValue(parseApiError(err));
    }
  }
);

export const fetchCurrentUser = createAsyncThunk(
  'auth/fetchCurrentUser',
  async (_, { getState, rejectWithValue }) => {
    try {
      const token = getState().auth.token;
      if (!token) throw new Error('No token found');
      
      const response = await fetch(`${API_URL}/me`, {
        method: 'GET',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || data.error || 'Session expired');
      return data.data; // returns { admin }
    } catch (err) {
      localStorage.removeItem('yt_admin_token');
      localStorage.removeItem('yt_admin_user');
      return rejectWithValue(parseApiError(err));
    }
  }
);

const initialState = {
  token: localStorage.getItem('yt_admin_token') || null,
  user: localStorage.getItem('yt_admin_user') ? JSON.parse(localStorage.getItem('yt_admin_user')) : null,
  isLoading: false,
  error: null,
  resetToken: null,
  emailForVerification: null,
  isOtpSent: false,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout: (state) => {
      state.token = null;
      state.user = null;
      state.error = null;
      state.resetToken = null;
      state.emailForVerification = null;
      state.isOtpSent = false;
      localStorage.removeItem('yt_admin_token');
      localStorage.removeItem('yt_admin_user');
    },
    clearError: (state) => {
      state.error = null;
    },
    resetResetFlow: (state) => {
      state.resetToken = null;
      state.emailForVerification = null;
      state.isOtpSent = false;
    }
  },
  extraReducers: (builder) => {
    builder
      // Register
      .addCase(registerAdmin.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(registerAdmin.fulfilled, (state, action) => {
        state.isLoading = false;
        state.emailForVerification = action.payload.email;
        state.isOtpSent = true;
      })
      .addCase(registerAdmin.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      // Verify Register OTP
      .addCase(verifyRegisterOtp.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(verifyRegisterOtp.fulfilled, (state, action) => {
        state.isLoading = false;
        state.token = action.payload.token;
        state.user = action.payload.admin;
        state.emailForVerification = null;
        state.isOtpSent = false;
      })
      .addCase(verifyRegisterOtp.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      // Login
      .addCase(loginAdmin.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(loginAdmin.fulfilled, (state, action) => {
        state.isLoading = false;
        state.token = action.payload.token;
        state.user = action.payload.admin;
      })
      .addCase(loginAdmin.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      // Forgot Password Request
      .addCase(forgotPasswordRequest.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(forgotPasswordRequest.fulfilled, (state, action) => {
        state.isLoading = false;
        state.emailForVerification = action.payload.email;
        state.isOtpSent = true;
      })
      .addCase(forgotPasswordRequest.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      // Verify Forgot OTP
      .addCase(verifyForgotPasswordOtp.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(verifyForgotPasswordOtp.fulfilled, (state, action) => {
        state.isLoading = false;
        state.resetToken = action.payload.resetToken;
      })
      .addCase(verifyForgotPasswordOtp.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      // Reset Forgot Password
      .addCase(resetForgotPassword.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(resetForgotPassword.fulfilled, (state) => {
        state.isLoading = false;
        state.resetToken = null;
        state.emailForVerification = null;
        state.isOtpSent = false;
      })
      .addCase(resetForgotPassword.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      // Fetch Current User
      .addCase(fetchCurrentUser.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchCurrentUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload.admin;
      })
      .addCase(fetchCurrentUser.rejected, (state, action) => {
        state.isLoading = false;
        state.token = null;
        state.user = null;
      });
  },
});

export const { logout, clearError, resetResetFlow } = authSlice.actions;
export default authSlice.reducer;

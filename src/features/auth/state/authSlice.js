// src/features/auth/state/authSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// Mock login API – replace with real endpoint later
const mockLogin = ({ email, password }) =>
  new Promise((resolve, reject) => {
    setTimeout(() => {
      if (email && password) {
        resolve({
          token: "mock-jwt-token",
          user: { name: email.split("@")[0], email },
        });
      } else {
        reject(new Error("Invalid credentials"));
      }
    }, 1200);
  });

export const login = createAsyncThunk("auth/login", async (payload, { rejectWithValue }) => {
  try {
    const data = await mockLogin(payload);
    return data;
  } catch (err) {
    return rejectWithValue(err.message);
  }
});

const initialState = {
  user: null,
  token: null,
  status: "idle", // 'idle' | 'loading' | 'succeeded' | 'failed'
  error: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout(state) {
      state.user = null;
      state.token = null;
      state.status = "idle";
      localStorage.removeItem("token");
    },
    hydrate(state) {
      const token = localStorage.getItem("token");
      if (token) {
        state.token = token;
        // In a real app you would decode the JWT to get user info
        state.user = { name: "PersistedUser" };
        state.status = "succeeded";
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.user = action.payload.user;
        state.token = action.payload.token;
        localStorage.setItem("token", action.payload.token);
      })
      .addCase(login.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || action.error.message;
      });
  },
});

export const { logout, hydrate } = authSlice.actions;
export default authSlice.reducer;

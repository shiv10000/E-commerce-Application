import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { AuthAPI } from "../../../utils/api";

const storedUser = localStorage.getItem("user")
  ? JSON.parse(localStorage.getItem("user"))
  : null;
const storedToken = localStorage.getItem("auth_token") || null;

const initialState = {
  user: storedUser,
  isLoggedIn: Boolean(storedUser && storedToken),
};

export const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    updateUser: (state, action) => {
      state.user = { ...state.user, ...action.payload };
      localStorage.setItem("user", JSON.stringify(state.user));
    },
    updateAddress: (state, action) => {
      state.user.address = { ...state.user.address, ...action.payload };
      localStorage.setItem("user", JSON.stringify(state.user));
    },
    logout: (state) => {
      state.user = null;
      state.isLoggedIn = false;
      localStorage.removeItem("user");
      localStorage.removeItem("auth_token");
    },
    login: (state, action) => {
      state.user = action.payload;
      state.isLoggedIn = true;
      localStorage.setItem("user", JSON.stringify(action.payload));
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.fulfilled, (state, action) => {
        state.user = action.payload.user;
        state.isLoggedIn = true;
      })
      .addCase(signupUser.fulfilled, (state, action) => {
        state.user = action.payload.user;
        state.isLoggedIn = true;
      })
      .addCase(loadMe.fulfilled, (state, action) => {
        state.user = action.payload.user;
        state.isLoggedIn = true;
      });
  },
});

export const { updateUser, updateAddress, logout, login } = userSlice.actions;
export default userSlice.reducer;

// Async thunks
export const loginUser = createAsyncThunk("user/loginUser", async (payload) => {
  const data = await AuthAPI.login(payload);
  if (data.token) localStorage.setItem("auth_token", data.token);
  localStorage.setItem("user", JSON.stringify(data.user));
  return data;
});

export const signupUser = createAsyncThunk("user/signupUser", async (payload) => {
  const data = await AuthAPI.signup(payload);
  if (data.token) localStorage.setItem("auth_token", data.token);
  localStorage.setItem("user", JSON.stringify(data.user));
  return data;
});

export const loadMe = createAsyncThunk("user/loadMe", async () => {
  const data = await AuthAPI.me();
  return data;
});


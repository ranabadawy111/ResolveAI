import { createSlice, PayloadAction } from "@reduxjs/toolkit";

type AuthState = { isAuthenticated: boolean; name: string; email: string };
const stored = localStorage.getItem("resolveai_auth");
const initialState: AuthState = stored
  ? JSON.parse(stored)
  : { isAuthenticated: false, name: "", email: "" };

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    login: (state, action: PayloadAction<{ name: string; email: string }>) => {
      state.isAuthenticated = true;
      state.name = action.payload.name;
      state.email = action.payload.email;
      localStorage.setItem("resolveai_auth", JSON.stringify(state));
    },
    logout: (state) => {
      state.isAuthenticated = false;
      state.name = "";
      state.email = "";
      localStorage.removeItem("resolveai_auth");
    },
  },
});
export const { login, logout } = authSlice.actions;
export default authSlice.reducer;

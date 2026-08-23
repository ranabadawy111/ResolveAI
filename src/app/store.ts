import { configureStore } from "@reduxjs/toolkit";
import { api } from "../api/api";
import uiReducer from "../features/ui/uiSlice";
import authReducer from "../features/auth/authSlice";

export const store = configureStore({
  reducer: { [api.reducerPath]: api.reducer, ui: uiReducer, auth: authReducer },
  middleware: (getDefault) => getDefault().concat(api.middleware),
});
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

import { createSlice, PayloadAction } from "@reduxjs/toolkit";

type UiState = { sidebarOpen: boolean; commandOpen: boolean };

const initialState: UiState = { sidebarOpen: false, commandOpen: false };

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    toggleSidebar: (state) => {
      state.sidebarOpen = !state.sidebarOpen;
    },
    setSidebarOpen: (state, action: PayloadAction<boolean>) => {
      state.sidebarOpen = action.payload;
    },
    setCommandOpen: (state, action: PayloadAction<boolean>) => {
      state.commandOpen = action.payload;
    },
  },
});

export const { toggleSidebar, setSidebarOpen, setCommandOpen } =
  uiSlice.actions;
export default uiSlice.reducer;

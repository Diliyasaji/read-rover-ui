import { createSlice, PayloadAction } from "@reduxjs/toolkit";

type Severity = "info" | "success" | "warning" | "error";

interface SnackbarState {
  open: boolean;
  message: string;
  severity: Severity;
  autoHideDuration: number;
}

const initialState: SnackbarState = {
  open: false,
  message: "",
  severity: "info",
  autoHideDuration: 4000,
};

const snackbarSlice = createSlice({
  name: "snackbar",
  initialState,
  reducers: {
    showSnackbar: (
      state,
      action: PayloadAction<{ message: string; severity?: Severity; autoHideDuration?: number }>
    ) => {
      state.open = true;
      state.message = action.payload.message;
      state.severity = action.payload.severity ?? "info";
      state.autoHideDuration = action.payload.autoHideDuration ?? 4000;
    },
    hideSnackbar: (state) => {
      state.open = false;
      state.message = "";
    },
  },
});

export const { showSnackbar, hideSnackbar } = snackbarSlice.actions;
export default snackbarSlice.reducer;

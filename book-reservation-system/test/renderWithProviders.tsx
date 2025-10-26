import React, { ReactElement, PropsWithChildren } from "react";
import { configureStore, createSlice, PreloadedState } from "@reduxjs/toolkit";
import { Provider } from "react-redux";
import { MemoryRouter } from "react-router-dom";
import { ThemeProvider, createTheme, CssBaseline } from "@mui/material";

type AuthState = { isAuthenticated: boolean; user: any | null };
type SnackbarState = {
  open: boolean;
  message: string;
  severity: "success" | "info" | "warning" | "error";
  autoHideDuration?: number;
};

export interface RootTestState {
  auth: AuthState;
  snackbar: SnackbarState;
}

const authSlice = createSlice({
  name: "auth",
  initialState: { isAuthenticated: false, user: null } as AuthState,
  reducers: {
    setUser: (state, action) => { state.user = action.payload; state.isAuthenticated = true; },
    clearUser: (state) => { state.user = null; state.isAuthenticated = false; },
  },
});

const snackbarSlice = createSlice({
  name: "snackbar",
  initialState: { open: false, message: "", severity: "info", autoHideDuration: 3000 } as SnackbarState,
  reducers: {
    showSnackbar: (state, action) => Object.assign(state, { open: true, ...action.payload }),
    hideSnackbar: (state) => { state.open = false; },
  },
});

export const testTheme = createTheme();

export function setupTestStore(preloadedState?: PreloadedState<RootTestState>) {
  return configureStore({ reducer: { auth: authSlice.reducer, snackbar: snackbarSlice.reducer }, preloadedState });
}

export function renderWithProviders(
  ui: ReactElement,
  { route = "/", preloadedState }: { route?: string; preloadedState?: PreloadedState<RootTestState> } = {}
) {
  const store = setupTestStore(preloadedState);
  const Wrapper = ({ children }: PropsWithChildren) => (
    <Provider store={store}>
      <MemoryRouter initialEntries={[route]}>
        <ThemeProvider theme={testTheme}>
          <CssBaseline />
          {children}
        </ThemeProvider>
      </MemoryRouter>
    </Provider>
  );
  return { Wrapper, store };
}

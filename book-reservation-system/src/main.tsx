// main.tsx
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Provider } from "react-redux";
import { store } from "./features/auth/redux/store";
import App from "./App";
import { CssBaseline } from "@mui/material";
import { createTheme, ThemeProvider } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary: {
      main: '#F54A05',  
      dark: '#17262E',  
      light: '#0F4259',
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: '#29ABE3',   
      dark: '#1F333D', 
      light: '#4A96B8',  
      contrastText: '#FFFFFF',
    },
    background: {
      default: '#17262E',
      paper: '#0F4259', 
    },
    text: {
      primary: '#000',
    },

  },
});
ReactDOM.createRoot(document.getElementById("root")!).render(
  <Provider store={store}>
    <CssBaseline />
    <BrowserRouter>
    <ThemeProvider theme={theme}>
      <App />
    </ThemeProvider>
    </BrowserRouter>
  </Provider>

);

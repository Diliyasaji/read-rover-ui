import ReactDOM from "react-dom/client";
import "./index.css";
import LoginPage from "./features/admin/pages/login/loginPage";
import Signup from "./features/admin/pages/login/components/signup";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import App from "./App";
import { StrictMode } from "react";
import { UserProvider } from "./shared/contexts/authContexts/UserContext";

ReactDOM.createRoot(document.getElementById("root")!).render(

  <StrictMode>
    <BrowserRouter>
      <UserProvider>
        <App />
      </UserProvider>

    </BrowserRouter>


  </StrictMode>
);

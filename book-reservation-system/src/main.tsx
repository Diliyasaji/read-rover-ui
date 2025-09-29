import ReactDOM from "react-dom/client";
import "./index.css";
import LoginPage from "./features/admin/pages/login/loginPage";
import Signup from "./features/admin/pages/login/components/signup";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import App from "./App";
import { StrictMode } from "react";
import { UserProvider } from "./shared/contexts/authContexts/UserContext";
import { store } from "./features/admin/redux/store";
import { Provider } from "react-redux";

ReactDOM.createRoot(document.getElementById("root")!).render(

  <StrictMode>
    <BrowserRouter>
      <UserProvider >
        <Provider store={store}>
          <App />
        </Provider>
        
      </UserProvider>

    </BrowserRouter>


  </StrictMode>
);

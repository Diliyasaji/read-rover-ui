import ReactDOM from "react-dom/client";
import "./index.css";
import LoginPage from "./features/admin/pages/login/loginPage";
import Signup from "./features/admin/pages/login/components/signup";
import { BrowserRouter, Route, Routes } from "react-router-dom";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<LoginPage />} />
      <Route path="/signup" element={<Signup />} />
    </Routes>
  </BrowserRouter>
);

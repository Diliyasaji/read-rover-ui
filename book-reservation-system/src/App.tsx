import { Link, Routes, Route, Navigate } from "react-router-dom";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";

import LoginPage from "./features/auth/pages/LoginPage";
import AdminDashboard from "./features/admin/pages/AdminDashboard";
import CatalogPage from "./features/catalog/pages/CatalogPage";
import ReservationPage from "./features/reservation/pages/ReservationPage";
import SuperAdminDashboard from "./features/superAdmin/pages/SuperAdminDashboard";
import ErrorPage from "./errorpage/ErrorPage";

export default function App() {
  return (
    <div>
      <Header />
      <nav style={{ padding: 12, borderBottom: "1px solid #eee" }}>
        <Link to="/catalog">Catalog</Link>{" | "}
        <Link to="/reservation">Reservation</Link>{" | "}
        <Link to="/admin">Admin</Link>{" | "}
        <Link to="/super-admin">Super Admin</Link>{" | "}
        <Link to="/login">Login</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Navigate to="/catalog" replace />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/catalog" element={<CatalogPage />} />
        <Route path="/reservation" element={<ReservationPage />} />
        <Route path="/super-admin" element={<SuperAdminDashboard />} />
        <Route path="*" element={<ErrorPage />} />
      </Routes>

      <Footer />
    </div>
  );
}

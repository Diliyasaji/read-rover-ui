import React, { useState } from "react";
import { Link, Routes, Route, Navigate } from "react-router-dom";
import ErrorPage from "./errorpage/ErrorPage";
// import LoginPage from "./features/auth/pages/LoginPage";
import LoginPage from "./features/admin/pages/login/loginPage";
import SignIn from "./features/admin/pages/login/components/signin";
import AdminDashboard from "./features/admin/pages/AdminDashboard";
import CatalogPage from "./features/catalog/pages/CatalogPage";
import ReservationPage from "./features/reservation/pages/ReservationPage";
import SuperAdminDashboard from "./features/super-admin/pages/SuperAdminDashboard";
import Header from "./components/layout/header";
import Footer from "./components/layout/footer";
import Home from "./shared/Home";
import { Signup } from "./features/admin/pages/login/components/signup";
export default function App() {

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const drawerWidth = 240;

  return (
    <div style={{ height: "100vh", fontFamily: 'Poppins' }}>
      {/* <Header /> */}
      {/* 
      <nav style={{ padding: 12, borderBottom: "1px solid #eee" }}>
        <Link to="/catalog">Catalog</Link>{" | "}
        <Link to="/reservation">Reservation</Link>{" | "}
        <Link to="/admin">Admin</Link>{" | "}
        <Link to="/super-admin">Super Admin</Link>{" | "}
        <Link to="/login">Login</Link>
      </nav> */}
      <Routes>
        {/* <Route path="/" element={<Navigate to="/catalog" replace />} /> */}
        {/* <Route path="/login" element={<LoginPage />} /> */}
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/catalog" element={<CatalogPage />} />
        <Route path="/reservation" element={<ReservationPage />} />
        <Route path="/super-admin" element={<SuperAdminDashboard />} />
        <Route path="*" element={<ErrorPage />} />

        <Route path="/dashboard" element={<Home sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} drawerWidth={drawerWidth} />} />
        <Route path="/" element={<LoginPage />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
      {/* <Footer /> */}
    </div>
  );
}

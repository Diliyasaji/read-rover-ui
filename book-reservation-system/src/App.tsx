import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";
import ErrorPage from "./errorpage/ErrorPage";
import LoginPage from "./features/admin/pages/login/loginPage";
import AdminDashboard from "./features/admin/pages/AdminDashboard";
import CatalogPage from "./features/catalog/pages/CatalogPage";
import ReservationPage from "./features/reservation/pages/ReservationPage";
import SuperAdminDashboard from "./features/super-admin/pages/SuperAdminDashboard";
import Home from "./features/admin/pages/dashboard/Home";
import { Signup } from "./features/admin/pages/login/components/signup";
import ManageBooks from "./features/admin/pages/dashboard/ManageBooks";
import Reservations from "./features/admin/pages/dashboard/Reservations";
import Reports from "./features/admin/pages/dashboard/Reports";
import Navbar from "./components/layout/Navigation/NavBar";
export default function App() {

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const drawerWidth = 240;

  return (
    <div style={{ height: "100vh", fontFamily: 'Poppins' }}>


      <Routes>

        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/catalog" element={<CatalogPage />} />
        <Route path="/reservation" element={<ReservationPage />} />
        <Route path="/super-admin" element={<SuperAdminDashboard />} />
        <Route path="*" element={<ErrorPage />} />

        <Route path="/home" element={<Home sidebarOpen={sidebarOpen} drawerWidth={drawerWidth} setSidebarOpen={setSidebarOpen} />} />
        <Route path="/" element={<LoginPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<Signup />} />

        <Route
          path="/ManageBooks"
          element={<ManageBooks sidebarOpen={sidebarOpen} drawerWidth={drawerWidth}  setSidebarOpen={setSidebarOpen} />}
        />
        <Route
          path="/Reservations"
          element={<Reservations sidebarOpen={sidebarOpen} drawerWidth={drawerWidth} setSidebarOpen={setSidebarOpen} />}
        />
        <Route
          path="/Reports"
          element={<Reports sidebarOpen={sidebarOpen} drawerWidth={drawerWidth} setSidebarOpen={setSidebarOpen} />}
        />
      </Routes>

    </div>
  );
}

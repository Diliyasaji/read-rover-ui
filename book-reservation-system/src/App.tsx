import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";
import LoginPage from "./features/admin/pages/login/loginPage";
import AdminDashboard from "./features/admin/pages/AdminDashboard";
import Home from "./features/admin/pages/dashboard/Home";
import { Signup } from "./features/admin/pages/login/components/signup";
import ManageBooks from "./features/admin/pages/dashboard/ManageBooks";
import Reservations from "./features/admin/pages/dashboard/Reservations";
import Reports from "./features/admin/pages/dashboard/Reports";
export default function App() {

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const drawerWidth = 240;

  return (
    <div style={{ height: "100vh", fontFamily: 'Poppins' }}>


      <Routes>

        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/home" element={<Home sidebarOpen={sidebarOpen} drawerWidth={drawerWidth} setSidebarOpen={setSidebarOpen} />} />
        <Route path="/" element={<LoginPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<Signup />} />

        <Route
          path="/ManageBooks"
          element={<ManageBooks sidebarOpen={sidebarOpen} drawerWidth={drawerWidth} setSidebarOpen={setSidebarOpen} />}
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

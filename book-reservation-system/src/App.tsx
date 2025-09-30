// App.tsx
import { useEffect, useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { onAuthStateChanged } from "firebase/auth";
import { Auth } from "./shared/firebase/config";
import { RootState } from "./redux/store";
import CatalogPage from "./features/catalog/pages/CatalogPage";
import ReservationPage from "./features/reservation/pages/ReservationPage";
import SuperAdminDashboard from "./features/superAdmin/pages/SuperAdminDashboard";
import Home from "./features/admin/pages/dashboard/home/Home";
import Signup from "./features/auth/components/Signup";
import LoginPage from "./features/auth/pages/login/LoginPage";
import AdminDashboardPage from "./features/admin/pages/dashboard/AdminDashboardPage";
import Reservations from "./features/admin/pages/dashboard/reservations/Reservations";
import Reports from "./features/admin/pages/dashboard/reports/Reports";
import ManageBooks from "./features/admin/pages/dashboard/managebooks/ManageBooks";
import { clearUser, setUser } from './features/auth/redux/slice/authSlice'

export default function App() {
  const dispatch = useDispatch();
  const { isAuthenticated } = useSelector((state: RootState) => state.auth);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const drawerWidth = 240;

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(Auth, async (currentUser) => {

      if (currentUser) {
        const token = await currentUser.getIdToken();

        dispatch(
          setUser({
            firstName: currentUser.displayName?.split(" ")[0] || "Admin",
            lastName: currentUser.displayName?.split(" ")[1] || "User",
            email: currentUser.email!,
            token,
          })
        );
      } else {
        dispatch(clearUser());
      }
    });

    return () => unsubscribe();
  }, [dispatch]);

  return (
    <Routes>
      {/* Public Routes */}
      <Route
        path="/"
        element={isAuthenticated ? <Navigate to="/home" replace /> : <Navigate to="/login" replace />}
      />
      <Route
        path="/login"
        element={isAuthenticated ? <Navigate to="/home" replace /> : <LoginPage />}
      />

      <Route path="/signup" element={<Signup />} />


      {/* Protected Routes */}
      <Route
        path="/home"
        element={
          isAuthenticated ? (
            <Home
              sidebarOpen={sidebarOpen}
              setSidebarOpen={setSidebarOpen}
              drawerWidth={drawerWidth}
            />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />
      <Route
        path="/admin"
        element={
          isAuthenticated ? (
            <AdminDashboardPage />
          ) : (
            <Navigate to="/" replace />
          )
        }
      />
      <Route
        path="/catalog"
        element={
          isAuthenticated ? (
            <CatalogPage />
          ) : (
            <Navigate to="/" replace />
          )
        }
      />
      <Route
        path="/reservation"
        element={
          isAuthenticated ? (
            <ReservationPage />
          ) : (
            <Navigate to="/" replace />
          )
        }
      />
      <Route
        path="/super-admin"
        element={
          isAuthenticated ? (
            <SuperAdminDashboard />
          ) : (
            <Navigate to="/" replace />
          )
        }
      />
      <Route
        path="/ManageBooks"
        element={
          isAuthenticated ? (
            <ManageBooks
              sidebarOpen={sidebarOpen}
              drawerWidth={drawerWidth}
              setSidebarOpen={setSidebarOpen}
            />
          ) : (
            <Navigate to="/" replace />
          )
        }
      />
      <Route
        path="/Reservations"
        element={
          isAuthenticated ? (
            <Reservations
              sidebarOpen={sidebarOpen}
              drawerWidth={drawerWidth}
              setSidebarOpen={setSidebarOpen}
            />
          ) : (
            <Navigate to="/" replace />
          )
        }
      />
      <Route
        path="/Reports"
        element={
          isAuthenticated ? (
            <Reports
              sidebarOpen={sidebarOpen}
              drawerWidth={drawerWidth}
              setSidebarOpen={setSidebarOpen}
            />
          ) : (
            <Navigate to="/" replace />
          )
        }
      />
    </Routes>
  );
}
// App.tsx
import { useEffect, useRef, useState } from "react";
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
import Reservations from "./features/admin/pages/dashboard/reservations/Reservations";
import Reports from "./features/admin/pages/dashboard/reports/Reports";
import ManageBooks from "./features/admin/pages/dashboard/managebooks/ManageBooks";
import { clearUser, setUser } from './features/auth/redux/slice/authSlice';
import { setAuthToken, signinAdmin } from "./service/user.service";
import AdminDashboardPage from "./features/admin/pages/dashboard/adminDashboardpage";

export default function App() {
  const dispatch = useDispatch();
  const { isAuthenticated } = useSelector((state: RootState) => state.auth);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const drawerWidth = 240;
  const [authChecked, setAuthChecked] = useState(false)
  const skipSigninRef = useRef(false); // Add this ref
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(Auth, async (currentUser) => {
      if (currentUser) {
        const token = await currentUser.getIdToken();
        setAuthToken(token);

        if (skipSigninRef.current) {
          skipSigninRef.current = false; 
          setAuthChecked(true);
          return;
        }

        const data = await signinAdmin();
        if (data.user) {
          dispatch(
            setUser({
              firstName: data.user.firstName || "Admin",
              lastName: data.user.lastName || "User",
              email: data.user.email,
              token,
              role: data.user.role,
            })
          );
        } else {
          dispatch(clearUser());
        }
      } else {
        dispatch(clearUser());
      }
      setAuthChecked(true);
    });

    return () => unsubscribe();
  }, [dispatch]);
  useEffect(() => {
    (window as any).__skipNextSignin = () => {
      skipSigninRef.current = true;
    };
  }, []);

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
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
import Home from "./shared/Home";
import Signup from "./features/auth/components/signUp";
import LoginPage from "./features/auth/pages/login/LoginPage";
import AdminDashboardPage from "./features/admin/pages/dashboard/adminDashboardpage";
import { clearUser, setUser } from "./features/auth/redux/slice/AuthSlice";
import { setAuthToken, signinAdmin } from "./service/user.service";

export default function App() {
  const dispatch = useDispatch();
  const { isAuthenticated } = useSelector((state: RootState) => state.auth);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const drawerWidth = 240;
  const [authChecked,setAuthChecked]=useState(false)
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(Auth, async (currentUser) => {
      if (currentUser) {
        const token = await currentUser.getIdToken();
        setAuthToken(token);
        const data = await signinAdmin(); 
        if (data.user) {
          dispatch(
            setUser({
              firstName: data.user.firstName || "Admin",
              lastName: data.user.lastName || "User",
              email: data.user.email,
              token,
              role: "Admin",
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
  return (
    <Routes>
      <Route
        path="/"
        element={isAuthenticated ? <Navigate to="/dashboardAdmin" replace /> : <LoginPage />}
      />
      <Route path="/signup" element={<Signup />} />

      <Route
        path="/dashboardAdmin"
        element={isAuthenticated ? (
          <Home sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} drawerWidth={drawerWidth} />
        ) : (
          <Navigate to="/" replace />
        )}
      />
      <Route path="/admin" element={isAuthenticated ? <AdminDashboardPage /> : <Navigate to="/" replace />}
      />
      <Route path="/catalog" element={isAuthenticated ? <CatalogPage /> : <Navigate to="/" replace />}
      />
      <Route path="/reservation" element={isAuthenticated ? <ReservationPage /> : <Navigate to="/" replace />}
      />
      <Route path="/super-admin" element={isAuthenticated ? <SuperAdminDashboard /> : <Navigate to="/" replace />}
      />
    </Routes>
  );
}

// App.tsx
import { JSX, useEffect, useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { onAuthStateChanged } from "firebase/auth";
import { Auth } from "./shared/firebase/config";
import { RootState } from "./redux/store";

// Pages
import CatalogPage from "./features/catalog/pages/CatalogPage";
import ReservationPage from "./features/reservation/pages/ReservationPage";
import SuperAdminDashboard from "./features/superAdmin/pages/SuperAdminDashboard";
import Home from "./shared/Home";
import Signup from "./features/auth/components/signUp";
import LoginPage from "./features/auth/pages/login/loginPage";
import AdminDashboardPage from "./features/admin/pages/dashboard/AdminDashboardPage";

// Redux
import { clearUser, setUser } from "./features/auth/redux/slice/authSlice";

// Other pages (from your bottom routes)
import ManageBooks from "./features/admin/pages/dashboard/ManageBooks";
import Reservations from "./features/admin/pages/dashboard/Reservations";
import Reports from "./features/admin/pages/dashboard/Reports";

// ✅ ProtectedRoute wrapper
function ProtectedRoute({ isAuthenticated, children }: { isAuthenticated: boolean; children: JSX.Element }) {
  return isAuthenticated ? children : <Navigate to="/login" replace />;
}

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
      {/* Public */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<Signup />} />

      {/* Protected */}
      <Route
        path="/"
        element={
          <ProtectedRoute isAuthenticated={isAuthenticated}>
            <Home sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} drawerWidth={drawerWidth} />
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboardAdmin"
        element={
          <ProtectedRoute isAuthenticated={isAuthenticated}>
            <Home sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} drawerWidth={drawerWidth} />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin"
        element={
          <ProtectedRoute isAuthenticated={isAuthenticated}>
            <AdminDashboardPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/catalog"
        element={
          <ProtectedRoute isAuthenticated={isAuthenticated}>
            <CatalogPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/reservation"
        element={
          <ProtectedRoute isAuthenticated={isAuthenticated}>
            <ReservationPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/super-admin"
        element={
          <ProtectedRoute isAuthenticated={isAuthenticated}>
            <SuperAdminDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/ManageBooks"
        element={
          <ProtectedRoute isAuthenticated={isAuthenticated}>
            <ManageBooks sidebarOpen={sidebarOpen} drawerWidth={drawerWidth} setSidebarOpen={setSidebarOpen} />
          </ProtectedRoute>
        }
      />
      <Route
        path="/Reservations"
        element={
          <ProtectedRoute isAuthenticated={isAuthenticated}>
            <Reservations sidebarOpen={sidebarOpen} drawerWidth={drawerWidth} setSidebarOpen={setSidebarOpen} />
          </ProtectedRoute>
        }
      />
      <Route
        path="/Reports"
        element={
          <ProtectedRoute isAuthenticated={isAuthenticated}>
            <Reports sidebarOpen={sidebarOpen} drawerWidth={drawerWidth} setSidebarOpen={setSidebarOpen} />
          </ProtectedRoute>
        }
      />

      {/* Catch-all */}
      <Route path="*" element={<Navigate to={isAuthenticated ? "/" : "/login"} replace />} />
    </Routes>
  );
}

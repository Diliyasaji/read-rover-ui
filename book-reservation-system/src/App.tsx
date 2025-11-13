import { useEffect, useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { onAuthStateChanged } from "firebase/auth";
import { Auth } from "./shared/firebase/config";
import { RootState } from "./redux/store";
import CatalogPage from "./features/catalog/pages/CatalogPage";
import Home from "./features/admin/pages/dashboard/home/Home";
import Reservations from "./features/admin/pages/dashboard/reservations/Reservations";
import ManageBooks from "./features/admin/pages/dashboard/managebooks/ManageBooks";
import AdminDashboardPage from "./features/admin/pages/dashboard/adminDashboardpage";
import { setAuthToken } from "./service/interceptor/Interceptor";
import LoginPage from "./features/auth/pages/login/loginPage";
import { signinAdmin } from "./features/auth/services/authService";
import { clearUser, setUser } from "./features/auth/redux/slice/authSlice";
import Signup from "./features/auth/components/signUp";
import LoadingRoutes from "./components/common/LoadingRoutes";
import SnackbarContainer from "./components/common/snackbarContainer";
import ChatBot from "./components/chatbot/ChatBot";
import ProtectedRoute from "./components/common/ProtectedRoutes";
import { UserRole } from "./constants/role";

export default function App() {
  const dispatch = useDispatch();
  const { isAuthenticated } = useSelector((state: RootState) => state.auth);

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const drawerWidth = 240;

  const [authChecked, setAuthChecked] = useState(false);
  const [minTimePassed, setMinTimePassed] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setMinTimePassed(true), 1700);
    return () => clearTimeout(timer);
  }, []);


  useEffect(() => {
    const unsubscribe = onAuthStateChanged(Auth, async (currentUser) => {
      if (currentUser) {
        const token = await currentUser.getIdToken();
        setAuthToken(token);

        const data = await signinAdmin();
        if (data?.user) {
          dispatch(
            setUser({
              firstName: data.user.firstName || "Admin",
              lastName: data.user.lastName || "User",
              email: data.user.email,
              token,
              role: data.user.role,
              id: data.user.id,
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

  if (!authChecked || !minTimePassed) {
    return <LoadingRoutes />;
  }

  return (
    <>
      <Routes>
        <Route path="/" element={isAuthenticated ? <Navigate to="/home" /> : <Navigate to="/login" />} />

        <Route path="/login" element={isAuthenticated ? <Navigate to="/home" /> : <LoginPage />} />

        <Route path="/signup" element={<Signup />} />
        <Route path="*" element={<Navigate to="/home" replace />} />

        <Route
          path="/home"
          element={
            <ProtectedRoute>
              <Home sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin"
          element={
            <ProtectedRoute  allowedRoles={[UserRole.Admin]}>
              <AdminDashboardPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/catalog"
          element={
            <ProtectedRoute>
              <CatalogPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/manage-books"
          element={
            <ProtectedRoute  allowedRoles={[UserRole.Admin]}>
              <ManageBooks
                sidebarOpen={sidebarOpen}
                drawerWidth={drawerWidth}
                setSidebarOpen={setSidebarOpen}
              />
            </ProtectedRoute>
          }
        />

        <Route
          path="/reservation-overview"
          element={
            <ProtectedRoute  allowedRoles={[UserRole.Admin]}>
              <Reservations
                sidebarOpen={sidebarOpen}
                drawerWidth={drawerWidth}
                setSidebarOpen={setSidebarOpen}
              />
            </ProtectedRoute>
          }
        />
      </Routes>
      <ChatBot />
      <SnackbarContainer />
    </>
  );
}

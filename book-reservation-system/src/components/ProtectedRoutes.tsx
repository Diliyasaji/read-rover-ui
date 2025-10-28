import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { RootState } from "../redux/store";
import { JSX } from "react";
import { UserRole } from "../constants/role";
import { mapRoleToEnum } from "../utils/roleMapper";
 
interface ProtectedRouteProps {
  children: JSX.Element;
  allowedRoles?: UserRole[];
}
 
export default function ProtectedRoute({ children, allowedRoles }: ProtectedRouteProps) {
  const { isAuthenticated, user } = useSelector((state: RootState) => state.auth);
 
  if (!isAuthenticated || !user) {
    return <Navigate to="/login" replace />;
  }
 
  if (allowedRoles && !allowedRoles.includes(mapRoleToEnum(user.role))) {
    return <Navigate to="/home" replace />;
  }
 
  return children;
}
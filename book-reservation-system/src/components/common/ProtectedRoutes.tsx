import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { JSX } from "react";
import { RootState } from "../../redux/store";
import { mapRoleToEnum } from "../../utils/roleMapper";
import { UserRole } from "../../constants/role";
 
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
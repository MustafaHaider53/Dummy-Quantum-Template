import { getToken } from "@/utils/localStorage";
import React from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
export type UserRole = "creator" | "brand";

interface ProtectedRouteProps {
  allowedRoles?: UserRole[];
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ allowedRoles }) => {
  const isAuthenticated = getToken();
  const location = useLocation();
  const user = null;

  if (!isAuthenticated) {
    return <Navigate to="/signin" state={{ from: location }} replace />;
  }
  // user.role
  if (allowedRoles && user && !allowedRoles.includes(user)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;

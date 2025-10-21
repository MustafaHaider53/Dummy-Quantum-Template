import { Navigate, Outlet } from "react-router-dom";
import { getToken } from "../utils/LocalStorage";
const PublicRoute = () => {
  return !getToken() ? <Outlet /> : <Navigate to="/dashboard" />;
};

export default PublicRoute;

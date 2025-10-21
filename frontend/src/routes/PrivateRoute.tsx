import { Navigate, Outlet } from "react-router-dom";
import { getToken } from "../utils/LocalStorage";
const PrivateRoute = () => {
  return getToken() ? <Outlet /> : <Navigate to="/login" />;
};

export default PrivateRoute;

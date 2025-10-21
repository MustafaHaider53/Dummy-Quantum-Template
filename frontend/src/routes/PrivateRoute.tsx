// routes/PrivateRoute.tsx
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { isGuestMode, hasSubscriptionAccess } from "@/utils/roleHelper";
import { useEffect } from "react";
import toast from "react-hot-toast";

const PrivateRoute = () => {
  const location = useLocation();
  const token = localStorage.getItem("authToken");
  const isGuest = isGuestMode();

  useEffect(() => {
    // Check if guest is trying to access subscription routes
    const isSubscriptionRoute = location.pathname.includes("/subscription");

    if (isGuest && isSubscriptionRoute) {
      console.log(
        "❌ Guest attempted to access subscription route:",
        location.pathname
      );
      toast.error("Access denied. Only admins can manage subscriptions.");
    }
  }, [location.pathname, isGuest]);

  // If no token, redirect to login
  if (!token) {
    console.log("🔒 No auth token found, redirecting to login");
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // If guest tries to access subscription routes, redirect to dashboard
  if (isGuest && location.pathname.includes("/subscription")) {
    console.log("🚫 Blocking guest access to subscription");
    return <Navigate to="/dashboard" replace />;
  }

  return <Outlet />;
};

export default PrivateRoute;

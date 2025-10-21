import React from "react";
import logo from "../../assets/logo.svg";
import { Outlet, Link } from "react-router-dom";

export const AuthLayout: React.FC = () => {
  return (
    <div className="min-h-screen max-h-screen flex items-center justify-center bg-layoutShade p-6 relative">
      <div className="absolute top-2 left-4 sm:top-4 sm:left-10 w-14 sm:w-20">
        <Link to="/login">
          <img src={logo} alt="logoImg" className="w-full" />
        </Link>
      </div>

      <Outlet />
    </div>
  );
};

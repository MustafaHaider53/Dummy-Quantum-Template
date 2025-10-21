import React from "react";
import logo from "../../assets/logo.svg";
import darklogo from "@/assets/darklogo.svg";
import { Outlet, Link } from "react-router-dom";

export const AuthLayout: React.FC = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-layoutShade dark:bg-darkBlack p-6 relative">
      <div className="absolute top-2 left-4 sm:top-4 sm:left-10 w-16 sm:w-20">
        <Link to="/login">
          <img src={logo} alt="logoImg" className="w-full dark:hidden" />
          <img
            src={darklogo}
            alt="logoImg"
            className="w-full hidden dark:block "
          />
        </Link>
      </div>
      
      <div className="w-full flex justify-center [@media(max-height:620px)]:mt-10">
        <Outlet />
      </div>
    </div>
  );
};

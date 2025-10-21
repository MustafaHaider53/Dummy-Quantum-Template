import { CiLogout } from "react-icons/ci";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Link, useLocation } from "react-router-dom";
import logo from "../../assets/logo.svg";
import clsx from "clsx";
import { links } from "../../constants/DashboardData";

export default function Sidebar() {
  const location = useLocation();

  return (
    <aside className="w-65 h-full bg-darklayoutShade text-white flex flex-col">
      {/* Logo */}
      <div className="flex justify-center py-3 md:hidden">
        <img src={logo} alt="Quantum Logo" className="w-22" />
      </div>

      {/* Links */}
      <ScrollArea className="flex-1">
        <nav className="space-y-1 px-auto ">
          {links.map(({ icon, label, to }) => {
            const fullPath = to === "." ? "/dashboard" : `/dashboard/${to}`;
            const isActive = location.pathname === fullPath;

            return (
              <Link
                key={label}
                to={to}
                className={clsx(
                  "group  flex items-center gap-5 pl-8 py-2 my-4 rounded-md text-sm font-light transition-all relative hover:font-semibold",
                  {
                    "text-secondaryBlack font-semibold": isActive,
                    "hover:text-secondaryBlack": !isActive,
                    "text-white": !isActive,
                  }
                )}
              >
                <img
                  src={icon}
                  alt="#"
                  className={clsx("w-6 h-6 transition-all", {
                    "filter invert-0": isActive,
                    "filter invert group-hover:invert-0": !isActive,
                  })}
                />

                {label}
                {/* Right-side black bar when active */}
                {isActive && (
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 bg-secondaryBlack h-6 w-[7px] rounded-l-sm"></div>
                )}
              </Link>
            );
          })}
        </nav>
      </ScrollArea>

      {/* Logout */}
      <div className="py-4 mx-auto">
        <Button
          variant="ghost"
          className="w-full justify-start text-sm text-white hover:text-secondaryBlack hover:bg-transparent cursor-pointer"
        >
          <CiLogout className="mr-1" />
          <Link to="logout">Logout</Link>
        </Button>
      </div>
    </aside>
  );
}

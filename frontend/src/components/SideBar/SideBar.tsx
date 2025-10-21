import { Wallet, Building, BotMessageSquare } from "lucide-react";
import { RxDashboard } from "react-icons/rx";
import { PiGraduationCap } from "react-icons/pi";
import { CiLogout } from "react-icons/ci";
import { HiOutlinePresentationChartLine } from "react-icons/hi2";
import { MdOutlineScreenshot } from "react-icons/md";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Link, useLocation } from "react-router-dom";
import logo from "../../assets/logo.svg";
import clsx from "clsx";
import delegatedAccess from "../../assets/dashboard/Delegated Access.svg";
const links = [
  { icon: <RxDashboard size={20} />, label: "Dashboard", to: "." },
  {
    icon: <Wallet size={20} />,
    label: "Budgeting Tool",
    to: "budgeting-tool",
  },
  {
    icon: <Building size={20} />,
    label: "Scenario Builder",
    to: "/scenario",
  },
  {
    icon: <BotMessageSquare size={20} />,
    label: "AI Assistant",
    to: "ai-assistant",
  },
  {
    icon: <HiOutlinePresentationChartLine size={20} />,
    label: "CMA Tool",
    to: "/cma",
  },
  {
    icon: <MdOutlineScreenshot size={20} />,
    label: "Snapshot Generator",
    to: "/snapshot",
  },
  {
    icon: <PiGraduationCap size={20} />,
    label: "Quantum Academy",
    to: "/academy",
  },
  {
    icon: <img src={delegatedAccess} alt="#" className="size-5" />,
    label: "Delegated Access",
    to: "/delegatedAccess",
  },
];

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
                  "flex items-center gap-5 pl-8 py-2 my-4 rounded-md text-sm font-light transition-all relative",
                  {
                    "text-secondaryBlack font-semibold": isActive,
                    "hover:text-secondaryBlack": !isActive,
                    "text-white": !isActive,
                  }
                )}
              >
                {icon}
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

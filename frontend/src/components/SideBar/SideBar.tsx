import { CiLogout } from "react-icons/ci";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useLocation, useNavigate } from "react-router-dom";
import logo from "../../assets/logo.svg";
import darklogo from "@/assets/darklogo.svg";
import clsx from "clsx";
import { links } from "../../constants/DashboardData";
interface props {
  handleSheetToggle?: () => void;
}
export default function Sidebar({ handleSheetToggle }: props) {
  const navigate = useNavigate();
  const location = useLocation();
  const handleClick = (to: string) => {
    navigate(to);
    handleSheetToggle?.();
  };
  const handleLogOut = () => {
    navigate("logout");
    handleSheetToggle?.();
  };
  return (
    <aside className="w-65 h-full bg-darklayoutShade dark:bg-lightBlack text-white flex flex-col">
      {/* Logo */}
      <div className="flex justify-center py-3 md:hidden">
        {}
        <img src={logo} alt="Quantum Logo" className="w-22 dark:hidden" />
        <img
          src={darklogo}
          alt="Quantum Logo"
          className="w-22 hidden dark:block"
        />
      </div>

      {/* Links */}
      <ScrollArea className="flex-1 overflow-y-auto">
        <nav className="space-y-1 px-auto ">
          {links.map(({ icon: Icon, label, to }) => {
            const fullPath = to === "." ? "/dashboard" : `/dashboard/${to}`;
            const isActive = location.pathname === fullPath;

            return (
              <p
                key={label}
                onClick={() => {
                  handleClick(to);
                }}
                className={clsx(
                  "group flex items-center gap-5 pl-8 py-2 my-4 rounded-md text-sm font-light transition-all relative cursor-pointer",
                  {
                    "text-secondaryBlack font-semibold dark:text-primaryBrown":
                      isActive,
                    "hover:text-secondaryBlack hover:font-semibold dark:hover:text-primaryBrown":
                      !isActive,
                    "text-white": !isActive,
                  }
                )}
              >
                <div
                  className={clsx("w-8", {
                    "text-secondaryBlack dark:text-primaryBrown": isActive,
                    "group-hover:text-secondaryBlack text-white dark:group-hover:text-primaryBrown":
                      !isActive,
                  })}
                >
                  <Icon />
                </div>

                {label}
                {/* Right-side black bar when active */}
                {isActive && (
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 bg-secondaryBlack dark:bg-primaryBrown h-6 w-[7px] rounded-l-sm"></div>
                )}
              </p>
            );
          })}
        </nav>
      </ScrollArea>

      {/* Logout */}
      <div className="py-4 mx-auto shrink-0">
        <Button
          onClick={handleLogOut}
          variant="ghost"
          className="w-full justify-start text-sm text-white hover:text-secondaryBlack hover:bg-transparent cursor-pointer dark:hover:bg-transparent dark:hover:text-red-600"
        >
          <CiLogout className="mr-1" />
          Logout
        </Button>
      </div>
    </aside>
  );
}

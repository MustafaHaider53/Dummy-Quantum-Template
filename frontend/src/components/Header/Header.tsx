import { Menu } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { InputField } from "../InputField/InputField";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import Sidebar from "../SideBar/SideBar";
import { useState } from "react";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import { Link, useNavigate } from "react-router-dom";
import logo from "../../assets/logo.svg";
import { Separator } from "@radix-ui/react-separator";

const Header: React.FC = () => {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
  };

  return (
    <header className="w-full px-4 py-1 sm:py-2 flex justify-between items-center bg-darklayoutShade">
      <div className="flex items-center gap-3">
        <div className=" justify-center px-18 hidden md:flex ">
          <img src={logo} alt="Quantum Logo" className="w-22" />
        </div>
        {/* Mobile sidebar */}
        <div className="md:hidden ">
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="cursor-pointer hover:bg-black/10"
              >
                <Menu className="text-white" />
              </Button>
            </SheetTrigger>

            <SheetContent side="left" className="w-65 p-0 !max-w-none">
              <Sidebar />
            </SheetContent>
          </Sheet>
        </div>

        {/* Search */}
        <div className="w-[160px] sm:w-[260px] md:w-[380px] px-4">
          <InputField
            label=""
            value={search}
            onChange={handleSearchChange}
            placeholder="Search..."
            variant="secondary"
          />
        </div>
      </div>

      {/* Right section: Bell, Avatar, Name */}
      <div className="flex items-center gap-2">
        <Button
          onClick={() => {
            navigate("/dashboard/shareQuantum");
          }}
          variant="secondary"
          size="sm"
          className="mt-2 bg-[#414040] text-white text-xs hover:bg-[#414040]/90 cursor-pointer px-4 rounded my-auto"
        >
          Share
        </Button>
        {/* <div className="relative px-1">
          <Bell className="text-white w-[20px] cursor-pointer relative" /> */}
        {/* notifcation alert div  */}
        {/* <div className="w-2 h-2 border border-white rounded-full absolute top-0 right-1 overflow-hidden"></div> */}
        {/* </div> */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <div className="flex items-center gap-1 cursor-pointer">
              <Avatar className="cursor-pointer">
                <AvatarFallback>JL</AvatarFallback>
              </Avatar>
              <p className="text-white text-xs hidden lg:block">Johny Larsen</p>
            </div>
          </DropdownMenuTrigger>

          <DropdownMenuContent
            align="end"
            className="w-48 rounded-lg text-secondaryBlack/70"
          >
            <DropdownMenuItem className="cursor-pointer">
              <Link to="/dashboard/advisor-list" className="w-full">
                Members
              </Link>
            </DropdownMenuItem>
            <Separator className="my-1 border-b-1 border-black/10" />
            <DropdownMenuItem className="cursor-pointer">
              <Link to="/dashboard/profile-settings" className="w-full">
                Profile Settings
              </Link>
            </DropdownMenuItem>
            <Separator className="my-1 border-b-1 border-black/10" />
            <DropdownMenuItem className="cursor-pointer">
              <Link to="/dashboard/subscription" className="w-full">
                Subscriptions
              </Link>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
};

export default Header;

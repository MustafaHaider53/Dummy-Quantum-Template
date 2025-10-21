import { Menu, UserRound } from "lucide-react";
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
import { useUserProfile } from "@/hooks/useUserProfile";
import { navIcons } from "@/assets/Navlinks/navlinksIcon";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
const Header: React.FC = () => {
  const { userProfile } = useUserProfile();
  const [search, setSearch] = useState("");
  const navigate = useNavigate();
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
  };
  const firstName = userProfile?.first_name?.trim();
  const lastName = userProfile?.last_name?.trim();
  const email = userProfile?.email;
  const username =
    firstName && lastName
      ? `${firstName} ${lastName}`
      : email?.split("@")[0] ?? "Profile";
  const initialsLetters =
    firstName && lastName
      ? `${firstName[0].toUpperCase()}${lastName[0].toUpperCase()}`
      : null;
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

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <div className="flex items-center gap-1 cursor-pointer">
              {userProfile ? (
                <Avatar className="cursor-pointer">
                  <AvatarFallback className="text-xs sm:text-sm">
                    {initialsLetters ? initialsLetters : <UserRound />}
                  </AvatarFallback>
                </Avatar>
              ) : (
                <Skeleton circle height={32} width={32} />
              )}

              <p className="text-white text-xs hidden lg:block">
                {userProfile ? username : <Skeleton width={80} height={12} />}
              </p>
            </div>
          </DropdownMenuTrigger>

          <DropdownMenuContent
            align="end"
            className="w-60 rounded-lg text-secondaryBlack/70"
          >
            <DropdownMenuItem asChild className="cursor-pointer">
              <Link
                to="advisor-list"
                className="w-full flex gap-2 items-center"
              >
                <img src={navIcons.memebers} alt="#" /> Members
              </Link>
            </DropdownMenuItem>
            <Separator className="my-1 border-b-1 border-black/10" />
            <DropdownMenuItem asChild className="cursor-pointer">
              <Link
                to="profile-settings"
                className="w-full flex gap-2 items-center"
              >
                <img src={navIcons.profileSettings} alt="#" /> Profile Settings
              </Link>
            </DropdownMenuItem>
            <Separator className="my-1 border-b-1 border-black/10" />
            <DropdownMenuItem asChild className="cursor-pointer">
              <Link
                to="subscription-plans"
                className="w-full flex gap-2 items-center"
              >
                <img src={navIcons.subscriptions} alt="#" /> Subscriptions
              </Link>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
};

export default Header;

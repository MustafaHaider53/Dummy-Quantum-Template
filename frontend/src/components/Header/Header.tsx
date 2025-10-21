import { Menu, UserRound, Moon } from "lucide-react";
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
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
} from "@/components/ui/dropdown-menu";
import { Link } from "react-router-dom";
import logo from "../../assets/logo.svg";
import darklogo from "@/assets/darklogo.svg";
import { Separator } from "@radix-ui/react-separator";
import { useUserProfile } from "@/hooks/useUserProfile";
import { navIcons } from "@/assets/Navlinks/navlinksIcon";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { useTheme } from "../ThemeProvider/ThemeProvider";
import { Switch } from "../ui/switch";
import { DialogBox } from "../Dialog/Dialog";
import { ShareQuantum } from "@/modals/ShareQuantum/ShareQuantum";

const Header: React.FC = () => {
  const [sheetOpen, setSheetOpen] = useState(false);
  const { theme, setTheme } = useTheme();
  const { userProfile } = useUserProfile();
  const [search, setSearch] = useState("");
  const [shareQuantum, setShareQuantum] = useState({
    id: undefined as string | undefined,
    isOpen: false,
  });

  // Currency state
  const currencyCodes = [
    "USD",
    "EUR",
    "GBP",
    "JPY",
    "PKR",
    "INR",
    "CAD",
    "AUD",
    "CNY",
    "SAR",
    "AED",
    "CHF",
  ];
  const displayNames = new Intl.DisplayNames(["en"], { type: "currency" });
  const [currentCurrency, setCurrentCurrency] = useState("");

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
  };

  const handleSheetToggle = () => {
    setSheetOpen(false);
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
    <header className="w-full px-4 py-1 sm:py-2 flex justify-between items-center bg-darklayoutShade dark:bg-lightBlack">
      <div className="flex items-center gap-3">
        {/* Logo */}
        <div className="justify-center px-18 hidden md:flex ">
          <img src={logo} alt="Quantum Logo" className="w-22 dark:hidden" />
          <img
            src={darklogo}
            alt="Quantum Logo"
            className="w-22 hidden dark:block"
          />
        </div>

        {/* Mobile sidebar */}
        <div className="md:hidden">
          <Sheet open={sheetOpen}>
            <SheetTrigger>
              <Button
                onClick={() => setSheetOpen(true)}
                variant="ghost"
                size="icon"
                className="cursor-pointer hover:bg-black/10"
              >
                <Menu className="text-white" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-65 p-0 !max-w-none">
              <Sidebar handleSheetToggle={handleSheetToggle} />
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

      {/* Right section */}
      <div className="flex items-center gap-2">
        {/* Currency Dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button className="bg-[#414040] dark:bg-primaryBrown">
              {currentCurrency || "Select Currency"}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-56 dark:bg-lightBlack dark:text-white dark:border-none">
            <DropdownMenuRadioGroup
              value={currentCurrency}
              onValueChange={(value) => setCurrentCurrency(value)}
            >
              {currencyCodes.map((code) => (
                <DropdownMenuRadioItem
                  key={code}
                  value={code}
                  className="hover:bg-upperBlack dark:focus:bg-upperBlack dark:hover:text-white"
                >
                  {displayNames.of(code)} ({code})
                </DropdownMenuRadioItem>
              ))}
            </DropdownMenuRadioGroup>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Share Button */}
        <Button
          onClick={() => setShareQuantum((prev) => ({ ...prev, isOpen: true }))}
          variant="secondary"
          size="sm"
          className="mt-2 bg-[#414040] text-white text-xs hover:bg-[#414040]/90 dark:bg-primaryBrown dark:hover:bg-primaryBrown/80 cursor-pointer px-4 rounded my-auto"
        >
          Share
        </Button>
        <DialogBox
          isOpen={shareQuantum.isOpen}
          title={shareQuantum.id ? "Update Your Member" : "Share Quantum"}
          description="Share Your Portal To Advisor Or Partner."
          showCloseButton={true}
          toggleButton={() =>
            setShareQuantum((prev) => ({ ...prev, isOpen: false }))
          }
        >
          <ShareQuantum
            id={shareQuantum.id}
            handleToggle={() =>
              setShareQuantum((prev) => ({ ...prev, isOpen: false }))
            }
          />
        </DialogBox>

        {/* Profile Dropdown */}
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
            className="w-60 rounded-lg text-secondaryBlack dark:bg-lightBlack dark:border-none"
          >
            <DropdownMenuItem asChild className="cursor-pointer">
              <Link
                to="advisor-list"
                className="w-full flex gap-2 items-center dark:text-white dark:hover:bg-upperBlack dark:focus:bg-upperBlack"
              >
                <navIcons.Members color={theme} /> Members
              </Link>
            </DropdownMenuItem>
            <Separator className="my-1 border-b-1 border-black/10 dark:border-white/20" />

            <DropdownMenuItem asChild className="cursor-pointer">
              <Link
                to="profile-settings"
                className="w-full flex gap-2 items-center dark:text-white dark:hover:bg-upperBlack"
              >
                <navIcons.Settings color={theme} /> Profile Settings
              </Link>
            </DropdownMenuItem>
            <Separator className="my-1 border-b-1 border-black/10 dark:border-white/20" />

            {/* Dark Mode Toggle */}
            <DropdownMenuItem
              asChild
              className="cursor-pointer dark:hover:bg-upperBlack"
            >
              <div className="w-full flex gap-2 items-center justify-between">
                <span className="flex items-center gap-3 dark:text-white">
                  <Moon className="h-4 w-4 dark:text-white" />
                  Dark mode
                </span>
                <Switch
                  className="cursor-pointer"
                  checked={theme === "dark"}
                  onCheckedChange={(checked) =>
                    setTheme(checked ? "dark" : "light")
                  }
                />
              </div>
            </DropdownMenuItem>
            <Separator className="my-1 border-b-1 border-black/10 dark:border-white/20" />

            <DropdownMenuItem asChild className="cursor-pointer">
              <Link
                to="subscription-plans"
                className="w-full flex gap-2 items-center dark:text-white dark:hover:bg-upperBlack"
              >
                <navIcons.Subscription color={theme} /> Subscriptions
              </Link>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
};

export default Header;

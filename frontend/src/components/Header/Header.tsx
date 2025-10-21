import { Menu, UserRound, ArrowLeft } from "lucide-react";
import { Moon } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import Sidebar from "../SideBar/SideBar";
import { useState, useEffect } from "react";
import {
  hasSubscriptionAccess,
  getUserRole,
  isGuestMode,
} from "@/utils/roleHelper";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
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
  const [isGuest, setIsGuest] = useState(false);
  const [userRole, setUserRole] = useState<"ADMIN" | "ADVISOR" | "PARTNER">(
    "ADMIN"
  );
  const [sheetOpen, setSheetOpen] = useState(false);
  const { theme, setTheme } = useTheme();
  const { userProfile, backToOwnPortal } = useUserProfile();
  const [shareQuantum, setShareQuantum] = useState({
    id: undefined as string | undefined,
    isOpen: false,
  });

  // Check guest mode on mount and when localStorage changes
  useEffect(() => {
    const checkGuestMode = () => {
      const role = getUserRole();
      const guestMode = isGuestMode();

      setUserRole(role);
      setIsGuest(guestMode);
    };

    checkGuestMode();

    // Listen for storage changes (when role changes)
    const handleStorageChange = () => {
      checkGuestMode();
    };

    window.addEventListener("storage", handleStorageChange);

    // Also check periodically in case of same-tab changes
    const interval = setInterval(checkGuestMode, 1000);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
      clearInterval(interval);
    };
  }, []);

  const handleSheetToggle = () => {
    setSheetOpen(false);
  };

  const handleBackToPortal = () => {
    if (
      window.confirm(
        "Are you sure you want to return to your own portal? You will be logged out from this portal."
      )
    ) {
      backToOwnPortal();
    }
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
    <>
      {/* Guest Mode Banner - Shows at top when user is viewing as guest */}
      {isGuest && (
        <div className="w-full bg-gradient-to-r from-primaryBrown to-primaryBrown/80 px-4 py-2.5 flex items-center justify-between sticky top-0 z-50 shadow-md">
          <div className="flex items-center gap-2">
            <div className="bg-white/20 rounded-full p-1.5">
              <UserRound className="h-4 w-4 text-white" />
            </div>
            <div>
              <p className="text-white text-xs font-semibold">
                Viewing as {userRole}
              </p>
              <p className="text-white/80 text-[10px]">
                You're accessing another user's portal
              </p>
            </div>
          </div>
          <Button
            onClick={handleBackToPortal}
            size="sm"
            className="bg-white text-primaryBrown hover:bg-white/90 text-xs h-7 px-3 font-semibold shadow-sm"
          >
            <ArrowLeft className="h-3 w-3 mr-1" />
            Back to Your Portal
          </Button>
        </div>
      )}

      {/* Main Header */}
      <header className="w-full px-4 py-1 sm:py-2 flex justify-between items-center bg-darklayoutShade dark:bg-lightBlack">
        <div className="flex items-center gap-3">
          <div className="justify-center px-18 hidden md:flex">
            <img src={logo} alt="Quantum Logo" className="w-22 dark:hidden" />
            <img
              src={darklogo}
              alt="Quantum Logo"
              className="w-22 hidden dark:block"
            />
          </div>
          <div className="md:hidden">
            <Sheet open={sheetOpen}>
              <SheetTrigger>
                <Button
                  onClick={() => {
                    setSheetOpen(true);
                  }}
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
        </div>

        <div className="flex items-center gap-2">
          {/* Show both Share and Back to Portal buttons when in guest mode */}
          {isGuest ? (
            <>
              {/* Back to Portal Button - Primary for guests */}
              <Button
                onClick={handleBackToPortal}
                variant="outline"
                size="sm"
                className="bg-[#414040] text-white text-xs hover:bg-[#414040]/90 dark:bg-primaryBrown dark:hover:bg-primaryBrown/80 cursor-pointer px-4 rounded"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Back to Your Portal</span>
                <span className="sm:hidden">Back</span>
              </Button>
            </>
          ) : (
            /* Share Button - Only show for admins */
            <Button
              onClick={() => {
                setShareQuantum((prev) => ({ ...prev, isOpen: true }));
              }}
              variant="secondary"
              size="sm"
              className="bg-[#414040] text-white text-xs hover:bg-[#414040]/90 dark:bg-primaryBrown dark:hover:bg-primaryBrown/80 cursor-pointer px-4 rounded"
            >
              Share
            </Button>
          )}

          <DialogBox
            isOpen={shareQuantum.isOpen}
            title={shareQuantum.id ? "Update Your Member" : "Share Quantum"}
            description="Share Your Portal To Advisor Or Partner."
            showCloseButton={true}
            toggleButton={() => {
              setShareQuantum((prev) => ({ ...prev, isOpen: false }));
            }}
          >
            <ShareQuantum
              id={shareQuantum.id}
              handleToggle={() => {
                setShareQuantum((prev) => ({ ...prev, isOpen: false }));
              }}
            />
          </DialogBox>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <div className="flex items-center gap-1 cursor-pointer">
                {userProfile ? (
                  <Avatar className="cursor-pointer">
                    <AvatarFallback className="text-xs sm:text-sm bg-transparent dark:bg-transparent border border-secondaryBlack dark:border-white text-secondaryBlack dark:text-white">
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
              {/* Show role indicator for guests */}
              {isGuest && (
                <>
                  <div className="px-3 py-2 bg-primaryBrown/10 dark:bg-primaryBrown/20">
                    <p className="text-xs font-semibold text-primaryBrown dark:text-primaryBrown">
                      Viewing as {userRole}
                    </p>
                  </div>
                  <Separator className="my-1 border-b-1 border-black/10 dark:border-white/20" />
                </>
              )}

              <DropdownMenuItem asChild className="cursor-pointer">
                <Link
                  to="advisor-list"
                  className="w-full flex gap-2 items-center text-base font-light text-[#7F7F7F] dark:text-white dark:hover:bg-upperBlack dark:focus:bg-upperBlack"
                >
                  <navIcons.Members color={theme} /> Members
                </Link>
              </DropdownMenuItem>
              <Separator className="my-1 border-b-1 border-black/10 dark:border-white/20" />
              <DropdownMenuItem asChild className="cursor-pointer">
                <Link
                  to="profile-settings"
                  className="w-full flex gap-2 items-center text-base font-light text-[#7F7F7F] dark:text-white dark:hover:bg-upperBlack"
                >
                  <navIcons.Settings color={theme} /> Profile Settings
                </Link>
              </DropdownMenuItem>
              <Separator className="my-1 border-b-1 border-black/10 dark:border-white/20" />

              <DropdownMenuItem
                asChild
                className="cursor-pointer dark:hover:bg-upperBlack"
              >
                <div className="w-full flex gap-2 items-center justify-between">
                  <span className="flex items-center gap-3 text-base font-light text-[#7F7F7F]">
                    <Moon className="h-4 w-4 text-[#7F7F7F] dark:text-white" />
                    <span className="text-sm font-light dark:text-white">
                      Dark mode
                    </span>
                  </span>
                  <Switch
                    className="cursor-pointer"
                    checked={theme === "dark"}
                    onCheckedChange={(checked) => {
                      setTheme(checked ? "dark" : "light");
                    }}
                  />
                </div>
              </DropdownMenuItem>

              {/* Only show Subscription link for ADMIN (not for guests) */}
              {hasSubscriptionAccess(userRole) && !isGuest && (
                <>
                  <Separator className="my-1 border-b-1 border-black/10 dark:border-white/20" />
                  <DropdownMenuItem asChild className="cursor-pointer">
                    <Link
                      to="subscription-plans"
                      className="w-full flex gap-2 items-center text-base font-light text-[#7F7F7F] dark:text-white dark:hover:bg-upperBlack"
                    >
                      <navIcons.Subscription color={theme} /> Subscriptions
                    </Link>
                  </DropdownMenuItem>
                </>
              )}

              {/* Back to Portal option in dropdown for guests */}
              {isGuest && (
                <>
                  <Separator className="my-1 border-b-1 border-black/10 dark:border-white/20" />
                  <DropdownMenuItem
                    onClick={handleBackToPortal}
                    className="cursor-pointer text-primaryBrown dark:text-primaryBrown font-semibold dark:hover:bg-upperBlack bg-primaryBrown/5 dark:bg-primaryBrown/10"
                  >
                    <ArrowLeft className="h-4 w-4 mr-2" />
                    Back to Your Portal
                  </DropdownMenuItem>
                </>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </header>
    </>
  );
};

export default Header;

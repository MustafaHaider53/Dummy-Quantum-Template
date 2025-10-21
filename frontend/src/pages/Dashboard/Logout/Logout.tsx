import { useTheme } from "@/components/ThemeProvider/ThemeProvider";
import { Button } from "@/components/ui/button";
import { useUserProfile } from "@/hooks/useUserProfile";
import { CircleX } from "lucide-react";
import { useNavigate } from "react-router-dom";

export const Logout = () => {
  const navigate = useNavigate();
  const { theme } = useTheme();

  const { clearProfile } = useUserProfile();

  const handleOnCancel = () => {
    navigate(-1);
  };

  const handleOnLogout = () => {
    clearProfile();
    localStorage.clear();

    if (theme) localStorage.setItem("vite-ui-theme", theme);
    navigate("/login");
  };
  return (
    <div className="fixed inset-0 z-1500 w-screen h-screen bg-black/30 backdrop-blur-sm flex items-center justify-center">
      <div className="space-y-0.5 sm:space-y-2 w-[310px] sm:w-[420px] lg:w-[450px] shadow-lg py-8 px-4 sm:px-8 bg-white dark:bg-lightBlack rounded-lg flex flex-col items-center relative">
        <div className=" flex justify-center items-center w-full">
          <h2 className="text-xl font-bold text-secondaryBlack dark:text-white">
            Are You Sure?
          </h2>
          <CircleX
            onClick={handleOnCancel}
            className="absolute right-3 top-3 text-primaryBrown w-6 h-6 sm:w-8 sm:h-8 cursor-pointer dark:text-white/50 dark:hover:text-white/40 hover:text-primaryBrown/70 "
          />
        </div>
        <div className="border-b-1 border-black/10 my-2 w-full dark:border-white"></div>
        <div className="flex flex-col justify-center items-start gap-4">
          <p className="text-sm sm:text-base text-dimSecondaryBlack pl-1 dark:text-white">
            Are you sure you want to logout?
          </p>
          <div className=" w-full flex flex-col sm:flex-row justify-center items-center gap-2">
            <Button
              onClick={handleOnCancel}
              variant="outline"
              className="px-16 py-5 cursor-pointer   mx-2 border-primaryBrown text-primaryBrown hover:bg-primaryBrown hover:text-white text-sm sm:text-base dark:text-white dark:border-white dark:bg-lightBlack"
            >
              Cancel
            </Button>
            <Button
              onClick={handleOnLogout}
              className=" mx-2 px-16 py-5 bg-red-500 cursor-pointer  text-sm sm:text-base hover:bg-red-500/80 font-semibold hover:text-white"
            >
              Logout
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

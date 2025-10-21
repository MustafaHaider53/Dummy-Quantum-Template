import { Button } from "@/components/ui/button";
import { CircleX } from "lucide-react";
import { useNavigate } from "react-router-dom";

export const Logout = () => {
  const navigate = useNavigate();

  const handleOnCancel = () => {
    navigate(-1);
  };

  const handleOnLogout = () => {
    localStorage.clear();
    navigate("/login");
  };
  return (
    <div className="fixed inset-0 z-1500 w-screen h-screen bg-black/30 backdrop-blur-sm flex items-center justify-center">
      <div className="w-[360px] sm:w-[430px] shadow-lg py-6 px-4 bg-white rounded-lg sm:scale-80 scale-75 flex flex-col items-center">
        <div className="relative flex justify-center items-center w-full">
          <h2 className="text-xl font-bold text-secondaryBlack">
            Are You Sure?
          </h2>
          <CircleX
            onClick={handleOnCancel}
            className="absolute right-0 text-primaryBrown w-8 h-8 cursor-pointer hover:text-primaryBrown/70 "
          />
        </div>
        <div className="border-b-1 border-black/10 my-2 w-full"></div>
        <div className="flex flex-col justify-center items-start gap-4">
          <p className="text-sm text-black/70">
            Are you sure you want to logout?
          </p>
          <div className=" w-full flex flex-col sm:flex-row justify-center items-center gap-2">
            <Button
              onClick={handleOnCancel}
              variant="outline"
              className="px-16 py-5 cursor-pointer   mx-2 border-primaryBrown text-primaryBrown hover:bg-primaryBrown hover:text-white"
            >
              Cancel
            </Button>
            <Button
              onClick={handleOnLogout}
              className=" mx-2 px-16 py-5 bg-red-500 cursor-pointer hover:bg-red-500/80 font-semibold hover:text-white"
            >
              Logout
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

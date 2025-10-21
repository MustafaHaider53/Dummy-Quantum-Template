import { Button } from "@/components/ui/button";
import { CircleX } from "lucide-react";
import { useNavigate } from "react-router-dom";
import AiLogo from "@/assets/dashboard/Ai Investment.svg";
import circularAlert from "@/assets/dashboard/Circular Alert.svg";

export const AIAdvicePopUP = () => {
  const navigate = useNavigate();
  const handleClick = () => {
    navigate(-1);
  };
  return (
    <div className="fixed inset-0 z-50 bg-black/30 backdrop-blur-sm flex justify-center items-center">
      <div className="w-[320px] sm:w-[430px] lg:w-[470px] shadow-lg p-12 bg-white dark:bg-lightBlack rounded-lg flex flex-col items-center relative">
        <CircleX
          onClick={handleClick}
          className="absolute right-5 top-5 text-primaryBrown w-8 h-8 cursor-pointer hover:text-primaryBrown/80 dark:text-white/50 dark:hover:text-white/40"
        />
        <h2 className="sm:text-2xl text-lg text-center font-semibold text-secondaryBlack dark:text-white mb-2 flex items-center gap-2">
          <img
            src={AiLogo}
            alt="#"
            className="w-7 bg-primaryBrown rounded-full p-1"
          />{" "}
          Investment Analysis
        </h2>
        <p className="text-center text-xs sm:text-base text-dimSecondaryBlack dark:text-white mb-3 sm:mb-7">
          This property has a negative cash flow but good equity growth
          potential. Consider these improvements:
        </p>
        <p className="flex items-start text-xs sm:text-base dark:text-white text-dimSecondaryBlack justify-start gap-2 my-1">
          <img src={circularAlert} alt="#" />
          Increasing rent by $50/week would make this cash flow positive.
        </p>
        <p className="flex items-start text-xs sm:text-base text-dimSecondaryBlack dark:text-white  justify-start gap-2 my-1">
          <img src={circularAlert} alt="#" />
          Consider refinancing at 4.9% to improve cash flow.
        </p>

        <div className="flex items-center justify-between gap-4 mt-6 w-full m">
          <Button
            onClick={handleClick}
            className="w-full bg-primaryBrown py-6 rounded-xl cursor-pointer hover:bg-primaryBrown/80"
          >
            Got it
          </Button>
        </div>
      </div>
    </div>
  );
};

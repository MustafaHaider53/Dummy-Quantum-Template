import { Button } from "@/components/ui/button";
import { CircleX } from "lucide-react";
import { useNavigate } from "react-router-dom";
import AiLogo from "@/assets/dashboard/Ai Investment.svg";
import circularAlert from "@/assets/dashboard/Circular Alert.svg";

export const AIAdvicePopUP = () => {
  const navigate = useNavigate();
  const handleClick = () => {
    navigate("/dashboard/scenario-builder");
  };
  return (
    <div className="fixed inset-0 z-50 bg-black/30 backdrop-blur-sm flex justify-center items-center">
      <div className="sm:scale-80 scale-75 w-[360px] sm:w-[430px] shadow-lg p-12 bg-white rounded-lg flex flex-col items-center relative">
        <CircleX
          onClick={handleClick}
          className="absolute right-5 top-5 text-primaryBrown w-8 h-8 cursor-pointer hover:text-primaryBrown/70"
        />
        <h2 className="text-xl sm:text-2xl text-center font-semibold text-secondaryBlack mb-2">
          <img src={AiLogo} alt="#" /> Investment Analysis
        </h2>
        <p className="text-center text-xs text-black/60 mb-3 sm:mb-7">
          This property has a negative cash flow but good equity growth
          potential. Consider these improvements:
        </p>
        <p className="flex items-start text-sm justify-start gap-2 my-1">
          <img src={circularAlert} alt="#" />
          Increasing rent by $50/week would make this cash flow positive.
        </p>
        <p className="flex items-start text-sm  justify-start gap-2 my-1">
          <img src={circularAlert} alt="#" />
          Consider refinancing at 4.9% to improve cash flow.
        </p>

        <div className="flex items-center justify-between gap-4 mt-6 w-full m">
          <Button
            onClick={handleClick}
            className="w-full bg-primaryBrown py-6 rounded-xl cursor-pointer"
          >
            Got it
          </Button>
        </div>
      </div>
    </div>
  );
};

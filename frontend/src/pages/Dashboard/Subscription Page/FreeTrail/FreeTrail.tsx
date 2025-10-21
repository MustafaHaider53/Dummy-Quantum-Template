import { CircleX } from "lucide-react";
import freetrail from "@/assets/dashboard/freetrail.svg";
import { Button } from "@/components/ui/button";
interface props {
  onClose: () => void;
}
export const FreeTrail = ({ onClose }: props) => {
  return (
    <div className="fixed inset-0 z-50 bg-black/10 backdrop-blur-xs flex justify-center items-center">
      <div className="sm:space-y-2 w-[300px] sm:w-[410px] md:w-[440px] lg:w-[520px] shadow-lg py-12 px-4 sm:px-8 bg-white dark:bg-lightBlack rounded-lg flex flex-col items-center relative">
        <CircleX
          onClick={onClose}
          className="absolute right-2 top-2 sm:right-3 sm:top-3 text-primaryBrown dark:text-white/50 dark:hover:text-white/40 w-6 h-6 sm:w-8 sm:h-8 cursor-pointer hover:text-primaryBrown/70"
        />
        <img src={freetrail} alt="#" className="w-32 sm:w-42" />
        <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-center font-semibold text-secondaryBlack dark:text-white  ">
          🎉 Enjoy Your 14-Day Free Trial!
        </h2>
        <p className="text-xs sm:text-base text-dimSecondaryBlack dark:text-white/80 text-center">
          You’re all set to explore everything we offer — completely free for 14
          days.
        </p>{" "}
        <p className="text-xs sm:text-base text-dimSecondaryBlack dark:text-white/80 text-center">
          After the trial ends, your selected plan will be activated
          automatically.
        </p>
        <div className="flex flex-col gap-2 sm:gap-4 w-full ">
          <Button
            onClick={onClose}
            variant="default"
            className="py-4 sm:py-6 my-2 text-sm sm:text-base  cursor-pointer bg-primaryBrown text-white hover:text-white text-center hover:bg-primaryBrown/80 rounded-lg"
          >
            Got It!
          </Button>
          <p className="text-xs sm:text-sm text-primaryBrown w-full">
            You can cancel anytime before the trial ends to avoid charges.
          </p>
        </div>
      </div>
    </div>
  );
};

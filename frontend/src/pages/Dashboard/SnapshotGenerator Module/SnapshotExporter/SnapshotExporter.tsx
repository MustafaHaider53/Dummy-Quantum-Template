import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import gmail from "@/assets/dashboard/Gmail.svg";
import pdf from "@/assets/dashboard/pdf.svg";
import sharelink from "@/assets/dashboard/Sharelink.svg";
import { CircleX } from "lucide-react";
import { useNavigate } from "react-router-dom";
import congragulation from "@/assets/dashboard/congratulation.svg"
export const SnapshotExporter = () => {
  const navigate = useNavigate();
  return (
    <div className="fixed inset-0 z-50 bg-black/30 backdrop-blur-sm flex justify-center items-center">
      <div className="sm:space-y-2 w-[300px] md:w-[390px] lg:w-[490px] shadow-lg py-12 px-4 sm:px-8 bg-white rounded-lg flex flex-col items-center relative">
        <CircleX
          onClick={() => {
            navigate(-1);
          }}
          className="absolute right-2 top-2 sm:right-3 sm:top-3 text-primaryBrown w-6 h-6 sm:w-8 sm:h-8 cursor-pointer hover:text-primaryBrown/70"
        />
        <img src={congragulation} alt="#"  className="w-32 sm:w-42"/>
        <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-center font-semibold text-secondaryBlack  ">
          Congratulations!
        </h2>
        <p className="text-sm text-dimSecondaryBlack">Your Snapshot is generated.</p>
        <div className="flex flex-col gap-2 sm:gap-4 w-full ">
          <Label className="text-sm text-label">Export Options:</Label>
          <Button
            variant="outline"
            className="text-primaryBrown py-6 text-sm sm:text-base  cursor-pointer hover:text-primaryBrown text-center"
          >
            <div className="h-10 w-10 flex items-center justify-center border border-primaryBrown p-2 rounded-full object-cover overflow-hidden">
              <img className="w-6" src={pdf} alt="#" />
            </div>
            Export Pdf
          </Button>
          <Button
            variant="outline"
            className="text-primaryBrown py-6 text-sm sm:text-base  cursor-pointer hover:text-primaryBrown items-center"
          >
            <div className="w-10 h-10 items-center justify-center flex border border-primaryBrown p-2 rounded-full object-cover overflow-hidden">
              <img className="w-6" src={gmail} alt="#" />
            </div>
            Email Report
          </Button>
          <Button
            variant="outline"
            className=" text-primaryBrown py-6 text-sm sm:text-base  cursor-pointer hover:text-primaryBrown text-center"
          >
            <div className="w-10 h-10 flex items-center justify-center border border-primaryBrown p-2 rounded-full object-cover overflow-hidden ">
              <img className="w-6" src={sharelink} alt="#" />
            </div>
            Export Pdf
          </Button>
        </div>
      </div>
    </div>
  );
};

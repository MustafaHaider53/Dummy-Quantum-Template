import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import property from "@/assets/dashboard/property.svg";
interface props {
  view: string;
  toggleViewMode: () => void;
}
export const LatestProperties = ({ toggleViewMode, view }: props) => {
  return (
    <div className="col-span-3 sm:col-span-3 lg:col-span-2 bg-white dark:bg-lightBlack rounded-md shadow-md p-4 ">
      <div className="flex justify-between items-center mb-2 text-secondaryBlack dark:text-white">
        <h3 className="text-base sm:text-xl font-semibold w-full">
          Latest Properties
        </h3>
        <div className="flex justify-end items-center  gap-1 w-full">
          <Label
            htmlFor="map-view"
            className="text-sm sm:text-base font-medium "
          >
            Map View:
          </Label>
          <Switch className="cursor-pointer" id="map-view" />
        </div>
      </div>

      {["Primary", "Investment"].map((type, idx) => (
        <Card
          key={idx}
          className="flex items-center justify-between px-2 py-3 mb-4  bg-card dark:bg-upperBlack dark:border-none"
        >
          <div className="flex gap-2  w-full">
            <img
              src={property}
              alt="property"
              className="w-16 h-16 rounded object-cover"
            />
            <div className="w-full">
              <div className="flex items-center justify-between w-full">
                <div className="flex flex-col sm:flex-row md:flex-col lg:flex-row justify-between items-start w-full">
                  <div className="flex flex-col w-full  ">
                    <h4 className="font-semibold text-xs sm:text-sm text-secondaryBlack dark:text-white">
                      42 Wallaby Way, Sydney
                    </h4>
                    <p className="text-xs text-dimSecondaryBlack dark:text-white">
                      $850,000 • 4 bed • 2 bath
                    </p>
                  </div>
                  <div className="flex justify-end w-full sm:w-auto md:w-full">
                    <div className="text-[10px]  text-center bg-dimBrown dark:bg-primaryBrown text-white px-4 w-[110px] py-1 rounded-md ">
                      {type}
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex  justify-start  gap-2 text-[10px] mt-2 flex-wrap text-white w-full">
                <span className=" px-2 py-0.5 rounded-full bg-dimBrown dark:bg-upperGray text-center ">
                  LVR: 65%
                </span>
                <span className="bg-dimBrown dark:bg-upperGray px-2 py-0.5 rounded-full text-center">
                  Equity: $297,500
                </span>
                <span className="bg-dimBrown dark:bg-upperGray px-2 py-0.5 rounded-full text-center ">
                  Cashflow: +$450/mo
                </span>
              </div>
            </div>
          </div>
        </Card>
      ))}
      <p
        onClick={toggleViewMode}
        className="text-primaryBrown text-end text-xs sm:text-sm underline font-semibold cursor-pointer hover:text-primaryBrown/80 my-2"
      >
        {view === "dashboard" ? "View All Properties" : "View Dashboard"}
      </p>
    </div>
  );
};

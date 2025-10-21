import { Card } from "@/components/ui/card";

interface PropertySlotProps {
  propertyImg: string;
  address: string;
  price: string;
  details: string; // e.g., "4 bed • 2 bath"
  type: string;
  lvr: string;
  equity: string;
  cashflow: string;
}

export const PropertySlot = ({
  propertyImg,
  address,
  price,
  details,
  type,
  lvr,
  equity,
  cashflow,
}: PropertySlotProps) => {
  return (
    <Card className="flex items-center justify-between px-2 py-3 mb-4 bg-card dark:bg-upperBlack dark:border-none">
      <div className="flex gap-2 w-full">
        <img
          src={propertyImg}
          alt="property"
          className="w-16 h-16 rounded object-cover"
        />

        <div className="w-full">
          {/* Top Row */}
          <div className="flex items-center justify-between w-full">
            <div className="flex flex-col sm:flex-row md:flex-col lg:flex-row justify-between items-start w-full">
              <div className="flex flex-col w-full">
                <h4 className="font-semibold text-xs sm:text-sm text-secondaryBlack dark:text-white">
                  {address}
                </h4>
                <p className="text-xs text-dimSecondaryBlack dark:text-white">
                  {price} • {details}
                </p>
              </div>

              <div className="flex justify-end w-full sm:w-auto md:w-full">
                <div className="text-[10px] text-center bg-dimBrown dark:bg-primaryBrown text-white px-4 w-[110px] py-1 rounded-md">
                  {type}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Tags */}
          <div className="flex justify-start gap-2 text-[10px] mt-2 flex-wrap text-white w-full">
            <span className="px-2 py-0.5 rounded-full bg-dimBrown dark:bg-upperGray text-center">
              LVR: {lvr}
            </span>
            <span className="bg-dimBrown dark:bg-upperGray px-2 py-0.5 rounded-full text-center">
              Equity: {equity}
            </span>
            <span className="bg-dimBrown dark:bg-upperGray px-2 py-0.5 rounded-full text-center">
              Cashflow: {cashflow}
            </span>
          </div>
        </div>
      </div>
    </Card>
  );
};

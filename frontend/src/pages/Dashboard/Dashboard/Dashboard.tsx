import { DashboardCard } from "@/components/DashboardCard/DashboardCard";
import { NetWorthChart } from "@/components/TrajectoryChart/TrajectoryChart";
import {
  DashboardCardData,
  type DashboardCardItem,
} from "../../../constants/DashboardData";
import { ArrowUp } from "lucide-react";
import { Progress } from "@/components/ui/progress";

import { Property } from "@/components/Property/Property";

export const Dashboard = () => {
  return (
    <div className="space-y-6">
      {/* Greeting & Cards */}
      <div className="flex flex-col sm:flex-row justify-between gap-2">
        <div className="w-full mt-4">
          <h1 className="text-lg sm:text-2xl font-semibold text-secondaryBlack dark:text-white">
            Client Dashboard
          </h1>
          <p className="text-xs sm:text-sm text-dimSecondaryBlack dark:text-white">
            Welcome back, John! Here's your investment overview.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-2">
        {DashboardCardData.map((item: DashboardCardItem, idx) => (
          <DashboardCard
            key={idx}
            title={item.title}
            value={item.value}
            arrow={<ArrowUp className="size-4" />}
            icon={item.icon}
          />
        ))}
      </div>

      {/* Chart */}
      <div>
        <NetWorthChart />
      </div>

      {/* Property + Investment Goals */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Properties */}
        <Property />

        {/* Investment Goals */}
        <div className="bg-white dark:bg-lightBlack shadow-md rounded-md p-4 col-span-3 lg:col-span-1 ">
          <h3 className="text-base sm:text-xl font-semibold text-secondaryBlack dark:text-white ">
            Investment Goals
          </h3>
          <div className="flex flex-col sm:flex-row lg:flex-col items-center justify-between gap-2">
            <div className="my-2 px-2 py-4 bg-card dark:bg-upperBlack rounded-md w-full">
              <h4 className="text-xs sm:text-sm font-medium text-secondaryBlack dark:text-white">
                Passive Income
              </h4>
              <p className="text-xs text-dimSecondaryBlack dark:text-white">
                $10,000/month by 2025
              </p>
              <div className="text-[8px] mt-1 flex justify-between items-center  ">
                <p className="text-dimSecondaryBlack dark:text-white">
                  Progress
                </p>
                <p className="text-primaryBrown font-medium dark:text-white">
                  47.5%
                </p>
              </div>
              <Progress
                value={40.5}
                className="mt-2 bg-[#E4DBD5] dark:bg-white/10 [&>[data-state=complete]]:bg-[#ADA7A1] [&>[data-state=indeterminate]]:bg-[#ADA7A1] dark:[&>[data-state=complete]]:bg-primaryBrown dark:[&>[data-state=indeterminate]]:bg-primaryBrown "
              />
            </div>

            <div className="my-2 px-2 py-4 bg-card dark:bg-upperBlack rounded-md w-full">
              <h4 className="text-xs sm:text-sm font-medium text-secondaryBlack dark:text-white">
                Passive Income
              </h4>
              <p className="text-xs text-dimSecondaryBlack dark:text-white">
                $10,000/month by 2025
              </p>
              <div className="text-[8px] mt-1 flex justify-between items-center ">
                <p className="text-dimSecondaryBlack dark:text-white">
                  Progress
                </p>
                <p className="text-primaryBrown font-medium dark:text-white">
                  47.5%
                </p>
              </div>
              <Progress
                value={40.5}
                className="mt-2 bg-[#E4DBD5] dark:bg-white/10 [&>[data-state=complete]]:bg-[#ADA7A1] [&>[data-state=indeterminate]]:bg-[#ADA7A1] dark:[&>[data-state=complete]]:bg-primaryBrown dark:[&>[data-state=indeterminate]]:bg-primaryBrown "
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

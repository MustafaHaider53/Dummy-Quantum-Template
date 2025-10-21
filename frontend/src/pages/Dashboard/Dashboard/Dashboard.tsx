import { DashboardCard } from "@/components/DashboardCard/DashboardCard";
import { NetWorthChart } from "@/components/TrajectoryChart/TrajectoryChart";
import {
  DashboardCardData,
  type DashboardCardItem,
} from "../../../constants/DashboardData";
import { ArrowUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import property from "@/assets/dashboard/property.svg";
import { CircularProgressWithLabel } from "@/components/CircularProgressWithLabel/CircularProgressWithLabel";
import { useState } from "react";
import { LatestProperties } from "../LatestProperties.tsx/LatestProperties";
import { useNavigate } from "react-router-dom";

export const Dashboard = () => {
  const navigate = useNavigate();
  type ViewMode = "dashboard" | "properties";
  const [view, setView] = useState<ViewMode>("dashboard");
  const toggleViewMode = () => {
    setView(view === "properties" ? "dashboard" : "properties");
  };
  if (view === "properties") {
    return <LatestProperties toggleViewMode={toggleViewMode} view={view} />;
  }
  const handleViewAcademy = () => {
    navigate("academy");
  };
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
        <Button
          variant="secondary"
          size="sm"
          className="mt-2 bg-primaryBrown text-white text-xs hover:bg-primaryBrown/80 cursor-pointer sm:text-sm py-4 sm:py-5"
        >
          + Add Property
        </Button>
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
        <LatestProperties toggleViewMode={toggleViewMode} view={view} />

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

      {/* Quantum Academy */}
      <div className="bg-white dark:bg-lightBlack p-4 shadow-md  rounded-md">
        <div className="flex flex-col sm:flex-row justify-between items-between mb-4">
          <h3 className="text-bae sm:text-xl font-semibold text-secondaryBlack dark:text-white">
            Quantum Academy
          </h3>
          <p
            onClick={handleViewAcademy}
            className="text-primaryBrown text-end text-xs sm:text-sm underline font-semibold cursor-pointer hover:text-primaryBrown/80 my-2"
          >
            View All Modules
          </p>
        </div>

        {/* Example usage with dynamic progress */}
        <div className="flex flex-col sm:flex-row gap-2 justify-between items-center p-4 mb-4 bg-card dark:bg-upperBlack rounded-md shadow-md">
          <div className="flex gap-4 w-full">
            <img
              src={property}
              alt="module"
              className="w-12 h-12 rounded object-cover"
            />
            <div className="">
              <div className="flex flex-col w-full">
                <h4 className=" text-xs sm:text-sm font-medium text-secondaryBlack dark:text-white">
                  Advanced Property Analysis
                </h4>
                <p className="text-xs text-dimSecondaryBlack dark:text-white">
                  Learn to analyze property metrics like a professional
                </p>
              </div>
              <Button
                variant="default"
                className="mt-2 bg-primaryBrown text-white text-[10px] hover:bg-primaryBrown/80 cursor-pointer"
              >
                Continue Learning
              </Button>
            </div>
          </div>
          <div className="flex justify-end w-full">
            <CircularProgressWithLabel value={100} />
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-2 justify-between items-center p-4 mb-4 bg-card dark:bg-upperBlack rounded-md shadow-md">
          <div className="flex gap-4 w-full">
            <img
              src={property}
              alt="module"
              className="w-12 h-12 rounded object-cover"
            />
            <div className="">
              <div className="flex flex-col w-full">
                <h4 className=" text-xs sm:text-sm font-medium text-secondaryBlack dark:text-white">
                  Advanced Property Analysis
                </h4>
                <p className="text-xs text-dimSecondaryBlack dark:text-white">
                  Learn to analyze property metrics like a professional
                </p>
              </div>
              <Button
                variant="default"
                className="mt-2 bg-primaryBrown text-white text-[10px] hover:bg-primaryBrown/80 cursor-pointer"
              >
                Continue Learning
              </Button>
            </div>
          </div>
          <div className="flex justify-end w-full">
            <CircularProgressWithLabel value={100} />
          </div>
        </div>
      </div>
    </div>
  );
};

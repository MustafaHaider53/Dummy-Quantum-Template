import { DashboardCard } from "@/components/DashboardCard/DashboardCard";
import { NetWorthChart } from "@/components/TrajectoryChart/TrajectoryChart";
import {
  DashboardCardData,
  type DashboardCardItem,
} from "../../../constants/DashboardData";
import { ArrowUp, ArrowLeft, ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import property from "@/assets/dashboard/property.svg";

export const Dashboard = () => {
  return (
    <div className="my-4 space-y-6">
      {/* Greeting & Cards */}
      <div className="flex justify-between">
        <div className="w-full">
          <h1 className="text-lg font-semibold text-secondaryBlack">
            Client Dashboard
          </h1>
          <p className="text-xs text-black/60">
            Welcome back, John! Here's your investment overview.
          </p>
        </div>
        <Button
          variant="secondary"
          size="sm"
          className="mt-2 bg-primaryBrown text-white text-xs hover:bg-primaryBrown/90 cursor-pointer"
        >
          + Add Property
        </Button>
      </div>

      <div className="flex flex-wrap justify-between gap-4">
        {DashboardCardData.map((item: DashboardCardItem, idx) => (
          <DashboardCard
            key={idx}
            title={item.title}
            value={item.value}
            arrow={<ArrowUp className="size-4" />} // or make this dynamic
            icon={item.icon}
          />
        ))}
      </div>

      {/* Chart */}
      <div>
        <NetWorthChart />
      </div>

      {/* Property + Investment Goals */}
      <div className="grid md:grid-cols-3 gap-6">
        {/* Properties */}
        <div className="col-span-3 sm:col-span-2 bg-white rounded-md shadow-md p-4 h-[320px]">
          <div className="flex justify-between items-center mb-2 ">
            <h3 className="text-lg font-semibold">Your Properties</h3>
            <div className="flex gap-2 ">
              <Button
                variant="outline"
                size="icon"
                className="bg-[#F2F2F2] text-primaryBrown"
              >
                <ArrowLeft className="w-4 h-4 " />
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="bg-[#F2F2F2] text-primaryBrown"
              >
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {["Primary", "Investment"].map((type, idx) => (
            <Card
              key={idx}
              className="flex items-center justify-between px-2 py-3 mb-4  bg-[#F2F2F2]"
            >
              <div className="flex gap-2  w-full">
                <img
                  src={property}
                  alt="property"
                  className="w-16 h-16 rounded object-cover"
                />
                <div className="w-full">
                  <div className="flex items-center justify-between w-full">
                    <div className="flex justify-between items-start w-full">
                      <div className="flex flex-col  ">
                        <h4 className="font-semibold text-sm">
                          42 Wallaby Way, Sydney
                        </h4>
                        <p className="text-xs text-muted-foreground">
                          $850,000 • 4 bed • 2 bath
                        </p>
                      </div>
                      <div className="text-xs  text-center bg-[#ADA7A1] text-white px-4 w-[110px] py-1 rounded-md">
                        {type}
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2 text-xs mt-2 flex-wrap text-white">
                    <span className=" px-2 py-0.5 rounded-full bg-[#ADA7A1]">
                      LVR: 65%
                    </span>
                    <span className="bg-[#ADA7A1] px-2 py-0.5 rounded-full">
                      Equity: $297,500
                    </span>
                    <span className="bg-[#ADA7A1] px-2 py-0.5 rounded-full">
                      Cashflow: +$450/mo
                    </span>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Investment Goals */}
        <div className="bg-white shadow-md rounded-md p-4 col-span-3 sm:col-span-1 ">
          <h3 className="text-lg font-semibold mb-4">Investment Goals</h3>
          <div className="flex sm:flex-col items-center justify-between gap-2">
            <div className="my-2 px-2 py-4 bg-[#F2F2F2] rounded-md w-1/2 sm:w-full">
              <h4 className="text-sm font-medium">Passive Income</h4>
              <p className="text-xs text-muted-foreground">
                $10,000/month by 2025
              </p>
              <div className="text-[9px] mt-1 flex justify-between items-center ">
                <p>Progress</p>
                <p>47.5%</p>
              </div>
              <Progress
                value={40.5}
                className="mt-2 bg-[#E4DBD5] [&>[data-state=complete]]:bg-[#ADA7A1] [&>[data-state=indeterminate]]:bg-[#ADA7A1]"
              />
            </div>

            <div className="p-4 bg-[#F2F2F2] rounded-md w-1/2 sm:w-full">
              <h4 className="text-sm font-medium">Portfolio Value</h4>
              <p className="text-xs text-muted-foreground">
                $5 million by 2025
              </p>
              <div className="text-[9px] mt-1 flex justify-between items-center ">
                <p>Progress</p>
                <p>47.5%</p>
              </div>
              <Progress
                value={47.5}
                className="mt-2 bg-[#E4DBD5] [&>[data-state=complete]]:bg-[#ADA7A1] [&>[data-state=indeterminate]]:bg-[#ADA7A1]"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Quantum Academy */}
      <div className="bg-white p-4 shadow-md  rounded-md">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold">Quantum Academy</h3>
          <a
            href="#"
            className="text-sm text-primaryBrown font-semibold hover:text-primaryBrown/90 underline"
          >
            View All Modules
          </a>
        </div>

        <div className="flex justify-between items-center p-4 mb-4 bg-[#F2F2F2] rounded-md shadow-md">
          <div className="flex gap-4">
            <img
              src={property}
              alt="module"
              className="w-12 h-12 rounded object-cover"
            />
            <div>
              <h4 className=" text-xs font-medium">
                Advanced Property Analysis
              </h4>
              <p className="text-xs text-muted-foreground">
                Learn to analyze property metrics like a professional
              </p>
              <Button
                variant="secondary"
                size="sm"
                className="mt-2 bg-primaryBrown text-white text-xs hover:bg-primaryBrown/90 cursor-pointer"
              >
                Continue Learning
              </Button>
            </div>
          </div>
          <div className="w-14 h-14 rounded-full border-[6px] border-primaryBrown flex items-center justify-center text-xs font-semibold">
            100%
          </div>
        </div>

        <div className="flex justify-between items-center p-4 mb-4 bg-[#F2F2F2] rounded-md shadow-md">
          <div className="flex gap-4">
            <img
              src={property}
              alt="module"
              className="w-12 h-12 rounded object-cover"
            />
            <div>
              <h4 className=" text-xs font-medium">
                Advanced Property Analysis
              </h4>
              <p className="text-xs text-muted-foreground">
                Learn to analyze property metrics like a professional
              </p>
              <Button
                variant="secondary"
                size="sm"
                className="mt-2 bg-primaryBrown text-white text-xs hover:bg-primaryBrown/90 cursor-pointer"
              >
                Continue Learning
              </Button>
            </div>
          </div>
          <div className="w-14 h-14 rounded-full border-[6px] border-gray-200 flex items-center justify-center text-xs font-semibold">
            0%
          </div>
        </div>
      </div>
    </div>
  );
};

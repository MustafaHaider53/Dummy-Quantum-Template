// src/components/CompareScenario/CompareScenario.tsx
import { FinancialSummary } from "@/components/FinancialSummary/FinancialSummary";
import { RiskAnalysis } from "@/components/RiskAnalysis/RiskAnalysis";
import { Button } from "@/components/ui/button";
import { ValueComparisonChart } from "@/components/ValueComparisonChart/ValueComparisonChart";
import {
  FinancialSummaryItems,
  RiskAnalysisData,
} from "@/constants/ScenarioBuilder/ScenarioBuilder";
import { Building, FileOutput } from "lucide-react";
export const CompareScenario = () => {
  const scenarios = [
    {
      propertyType: "Apartments",
      propertyAddress: "123 Investment St, Sydney NSW 2000",
      purchasePrice: 860000,
      depositAmount: 172,
      weeklyRent: 500,
      rentalYield: 3.5,
      FinancialSummaryItems,
      RiskAnalysisData,
      chart: {
        labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
        data: [10, 50, 90, 30, 20, 10],
        yAxisTicks: [0, 20, 40, 60, 80, 100],
        yAxisFormatter: (val: any) => val.toString(),
      },
    },
    {
      propertyType: "Farm House",
      propertyAddress: "124 Investment St, Sydney NSW 2010",
      purchasePrice: 1200000,
      depositAmount: 198,
      weeklyRent: 1500,
      rentalYield: 4.5,
      FinancialSummaryItems,
      RiskAnalysisData,
      chart: {
        labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
        data: [10, 50, 90, 30, 20, 10],
        yAxisTicks: [0, 20, 40, 60, 80, 100],
        yAxisFormatter: (val: any) => val.toString(),
      },
    },
  ];
  const formatCurrency = (value: number) =>
    `$${value.toLocaleString(undefined, { minimumFractionDigits: 0 })}`;

  return (
    <div className="py-6 px-3 min-h-screen bg-white shadow-md rounded-lg">
      <div className="flex flex-col sm:flex-row gap-2 sm:gap-0 justify-between -center mb-4 ">
        <div>
          <h1 className="text-sm md:text-lg lg::text-xl font-semibold text-secondaryBlack">
            Compare Scenario
          </h1>
          <p className="text-[9px] sm:text-[12px] text-gray-500">
            Compare Investment Scenarios Of Properties.
          </p>
        </div>
        <Button className="bg-primaryBrown text-white px-4 py-2 rounded-md text-xs sm:text-sm font-medium shadow-sm flex items-center justify-center gap-2 cursor-pointer hover:bg-primaryBrown/80">
          <FileOutput className="w-4 sm:w-5" /> Export Report
        </Button>
      </div>

      <div className="grid grid-cols-1  sm:grid-cols-2  md:grid-cols-1 lg:grid-cols-2 divide-x divide-gray-200 ">
        {scenarios.map((scenario, idx) => (
          <div key={idx} className="space-y-4 mb-4 ">
            <div className="px-2 space-y-4">
              <div className="bg-dimBrown/50 py-2 sm:py-4 text-xs sm:text-sm lg:text-lg rounded-lg font-semibold flex items-center justify-center gap-2">
                <Building size={20} /> Scenario {idx + 1}
              </div>
              <div className="flex justify-center items-center">
                <Button className="bg-primaryBrown text-white px-4 py-2 rounded-md text-xs sm:text-sm font-medium shadow-sm flex items-center justify-center gap-2 cursor-pointer hover:bg-primaryBrown/80">
                  Property 1
                </Button>
              </div>
              <hr className="border-gray-200" />

              {/* Header */}
              <div>
                <div className="flex justify-between items-center">
                  <p className="font-semibold text-gray-800 text-xs sm:text-sm">
                    {`Property ${idx}`}
                  </p>
                  <p className="font-semibold text-xs sm:text-sm text-gray-800">
                    Property Type
                  </p>
                </div>
                <div className="flex justify-between items-center">
                  <p className="text-xs md:text-sm text-gray-500">
                    {scenario.propertyAddress}
                  </p>
                  <p className="text-xs md:text-sm text-gray-500">
                    {scenario.propertyType}
                  </p>
                </div>
              </div>

              <hr className="border-gray-200" />

              {/* Purchase Price / Deposit */}
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-xs sm:text-sm font-semibold text-gray-800">
                    Purchase Price
                  </p>
                  <p className="text-xs md:text-sm text-gray-600">
                    {formatCurrency(scenario.purchasePrice)}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xs sm:text-sm font-semibold text-gray-800">
                    Deposit Amount
                  </p>
                  <p className="text-xs  md:text-sm text-gray-600">
                    {formatCurrency(scenario.depositAmount)}
                  </p>
                </div>
              </div>

              <hr className="border-gray-200" />

              {/* Weekly Rent / Rental Yield */}
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-xs sm:text-sm font-semibold text-gray-800">
                    Weekly Rent
                  </p>
                  <p className=" text-xs  md:text-sm text-gray-600">
                    {formatCurrency(scenario.weeklyRent)}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xs sm:text-sm font-semibold text-gray-800">
                    Rental Yield
                  </p>
                  <p className="text-xs md:text-sm text-gray-600">
                    {scenario.rentalYield}%
                  </p>
                </div>
              </div>
            </div>
            <hr className="border-gray-200 mx-2" />

            <FinancialSummary
              shadow="none"
              data={scenario.FinancialSummaryItems}
            />
            <hr className="border-gray-200 mx-2" />

            <RiskAnalysis risks={scenario.RiskAnalysisData} shadow="none" />
            <hr className="border-gray-200 mx-2" />

            <div className="w-full px-2  mx-auto">
              <h3 className="text-secondaryBlack font-semibold my-2 text-sm md:text-lg">
                Portfolio Projections
              </h3>
              <ValueComparisonChart
                labels={scenario.chart.labels}
                data={scenario.chart.data}
                yAxisTicks={scenario.chart.yAxisTicks}
                yAxisFormatter={scenario.chart.yAxisFormatter}
              />
            </div>
            <hr
              className={`border border-gray-200 my-2 sm:hidden ${
                idx === 0 ? "block" : "hidden"
              }`}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

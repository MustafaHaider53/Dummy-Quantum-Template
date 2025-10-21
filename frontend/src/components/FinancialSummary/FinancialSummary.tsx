import React from "react";
import clsx from "clsx";
import { type SummaryItem } from "@/constants/ScenarioBuilder/ScenarioBuilder";

interface FinancialSummaryProps {
  data: SummaryItem[];
  shadow?: string;
}

export const FinancialSummary: React.FC<FinancialSummaryProps> = ({
  data,
  shadow,
}) => {
  return (
    <div
      className={` p-4  w-1/2 ${
        shadow ? "w-full" : "w-full shadow-sm rounded-lg bg-white"
      }  sm:w-full md:w-full min-h-[275px]`}
    >
      <h2 className="text-sm  md:text-lg font-semibold text-gray-800 mb-4">
        Financial Summary
      </h2>

      {data.map(({ label, value, isCurrency, isPercentage }) => {
        const rowClass = clsx(
          "flex justify-between items-center mb-3 p-2 rounded-md",
          {
            "bg-red-100 text-red-600": value < 0,
            "bg-gray-100 text-gray-800": value >= 0 && value <= 2000,
            "text-green-600 bg-gray-100 ": value > 2000,
          }
        );

        return (
          <div key={label} className={rowClass}>
            <span className="text-sm text-gray-500">{label}</span>
            <span className="text-base font-medium">
              {value < 0 ? "-" : ""}
              {isCurrency ? "$" : ""}
              {Math.abs(value).toLocaleString()}
              {isPercentage ? "%" : ""}
            </span>
          </div>
        );
      })}
    </div>
  );
};

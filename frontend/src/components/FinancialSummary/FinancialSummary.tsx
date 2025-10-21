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
        shadow
          ? "w-full"
          : "w-full shadow-sm rounded-lg bg-white dark:bg-lightBlack"
      }  sm:w-full md:w-full min-h-[275px]`}
    >
      <h2 className="text-base  sm:text-xl font-semibold text-secondaryBlack dark:text-white mb-4">
        Financial Summary
      </h2>

      {data.map(({ label, value, isCurrency, isPercentage }) => {
        const rowClass = clsx(
          "flex justify-between items-center mb-3 p-2 rounded-md h-14",
          {
            "bg-red-100 dark:bg-darkSecondaryRed text-red-600 dark:text-darkPrimaryRed":
              value < 0,
            "bg-gray-100 text-gray-800 dark:bg-upperBlack":
              value >= 0 && value <= 2000,
            "bg-green-100 dark:bg-darkSecondaryGreen/20 text-green-600 dark:text-darkPrimaryGreen":
              label === "Monthly Rent",
            "text-green-600 bg-gray-100  ": value > 2000,
          }
        );
        const labelClass = clsx({
          "text-red-600": value < 0,
          "text-green-600": label === "Monthly Rent",
          "text-label dark:text-white": value >= 0 && value <= 2000,
        });

        return (
          <div key={label} className={rowClass}>
            <span className={`text-sm ${labelClass}`}>{label}</span>
            <span className={`text-base font-medium ${labelClass}`}>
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

import React from "react";
import clsx from "clsx";

interface FinancialSummaryProps {
  monthlyRepayment: number;
  monthlyRent: number;
  monthlyCashflow: number;
  lvr: number;
}

export const FinancialSummary: React.FC<FinancialSummaryProps> = ({
  monthlyRepayment,
  monthlyRent,
  monthlyCashflow,
  lvr,
}) => {
  return ( 
    <div className="rounded-lg p-4 bg-white w-1/2 shadow-sm md:w-full min-h-[275px]">
      <div className="">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">
          Financial Summary
        </h2>

        {/* Monthly Repayment */}
        <div className="flex justify-between mb-3">
          <span className="text-sm text-gray-500">Monthly Repayment</span>
          <span className="text-base font-medium text-gray-800">
            ${monthlyRepayment.toLocaleString()}
          </span>
        </div>

        {/* Monthly Rent */}
        <div className="flex justify-between mb-3">
          <span className="text-sm text-gray-500">Monthly Rent</span>
          <span className="text-base font-medium text-green-500">
            ${monthlyRent.toLocaleString()}
          </span>
        </div>

        {/* Monthly Cashflow */}
        <div
          className={clsx(
            "flex justify-between items-center mb-3 p-2 rounded-md",
            {
              "bg-red-100 text-red-600": monthlyCashflow < 0,
              "bg-green-100 text-green-600": monthlyCashflow >= 0,
            }
          )}
        >
          <span className="text-sm">Monthly Cashflow</span>
          <span className="font-semibold">
            {monthlyCashflow < 0 ? "-" : ""}$
            {Math.abs(monthlyCashflow).toLocaleString()}
          </span>
        </div>

        {/* LVR */}
        <div className="flex justify-between">
          <span className="text-sm text-gray-500">LVR</span>
          <span className="text-base font-medium text-gray-800">{lvr}%</span>
        </div>
      </div>
    </div>
  );
};

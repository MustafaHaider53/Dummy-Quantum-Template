import React from "react";
import { currencyFormat } from "@/utils/helperfunctions";
import Skeleton from "react-loading-skeleton";
interface BudgetCardProps {
  title: string;
  value: string;
  icon?: React.ReactNode;
  className?: string;
}

export const BudgetCard = ({
  title,
  value,
  icon,
  className = "",
}: BudgetCardProps) => (
  <div
    className={`px-4 py-8 bg-white dark:bg-lightBlack shadow rounded-xl flex items-center justify-between ${className} overflow-auto`}
  >
    <div className="flex flex-col gap-1">
      <p className="text-xs sm:text-sm text-dimSecondaryBlack dark:text-white ">
        {title}
      </p>

      <p className="text-lg sm:text-2xl font-medium">{currencyFormat(value)}</p>
    </div>
    {icon && icon}
  </div>
);

import React from "react";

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
    className={`px-4 py-8 bg-white shadow rounded-xl flex items-center justify-between ${className} overflow-auto`}
  >
    <div className="flex flex-col gap-1">
      <p className="text-xs sm:text-sm text-dimSecondaryBlack ">{title}</p>
      <p className="text-lg sm:text-2xl font-medium">${value}</p>
    </div>
    {icon && <div className={` ${className} scale-170 px-2 text-2xl`}>{icon}</div>}
  </div>
);

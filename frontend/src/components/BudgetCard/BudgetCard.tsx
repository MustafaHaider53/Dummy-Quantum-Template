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
    <div>
      <p className="text-xs text-gray-500">{title}</p>
      <p className="text-xl font-semibold">${value}</p>
    </div>
    {icon && <div className={` ${className} scale-170 px-2 text-2xl`}>{icon}</div>}
  </div>
);

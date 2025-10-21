import React from "react";
import { currencyFormat } from "@/utils/helperfunctions";
interface AnalysisCardProps {
  title: string;
  value?: string | number;
  icon: React.ReactNode;
  recommendation: string;
  bgColor: string;
  textColor: string;
}
export const AnalysisCard: React.FC<AnalysisCardProps> = ({
  title,
  value,
  icon,
  recommendation,
  bgColor,
  textColor,
}) => {
  const currency = value ?? 0;
  return (
    <div
      className={`w-full p-2 rounded-md ${
        bgColor === "green" ? "bg-secondaryGreen/20" : "bg-[#F4C5C5] "
      }`}
    >
      <div className="flex items-center justify-between">
        <h3
          className={`text-xs ${
            textColor === "green" ? "text-primaryGreen" : "text-red-600/70"
          } `}
        >
          {title}
        </h3>
        <div
          className={`text-xs ${
            textColor === "green" ? "text-primaryGreen" : "text-red-600/70"
          } `}
        >
          {icon}
        </div>
      </div>
      <div className="flex flex-col item-start justify-center">
        <h3
          className={`text-sm:text-base ${
            textColor === "green" ? "text-primaryGreen  " : "text-red-600/70"
          } `}
        >
          {currencyFormat(currency)}
        </h3>
        <p className="text-xs text-dimSecondaryBlack dark:text-white">{recommendation}</p>
      </div>
    </div>
  );
};

import React from "react";
import { currencyFormat } from "@/utils/helperfunctions";
import { CircleSmall } from "lucide-react";

interface AnalysisCardProps {
  title: string;
  value?: string | number;
  icon: React.ReactNode;
  recommendation: string[] | string;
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

  const bgClass =
    bgColor === "green"
      ? "bg-secondaryGreen/20"
      : bgColor === "yellow"
      ? "bg-[#FFFBD3] dark:bg-[#B2AB6E]"
      : "bg-[#F9F9F9] dark:bg-upperBlack";

  const textClass =
    textColor === "green"
      ? "text-primaryGreen"
      : textColor === "yellow"
      ? "text-yellow-600 dark:text-[#D9C72A]"
      : "text-primaryBrown";

  return (
    <div className={`w-full p-2 rounded-md ${bgClass}`}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className={`text-xs ${textClass}`}>{title}</h3>
        <div className={`text-xs ${textClass}`}>{icon}</div>
      </div>

      {/* Value + Recommendations */}
      <div className="flex flex-col items-start justify-center">
        {value && (
          <h3 className={`text-sm md:text-base font-medium ${textClass}`}>
            {currencyFormat(currency)}
          </h3>
        )}

        {Array.isArray(recommendation) ? (
          <div className="flex flex-col gap-1">
            {recommendation.map((recom, index) => (
              <p
                key={index}
                className="text-xs text-gray-600 dark:text-gray-300 flex items-top"
              >
                <CircleSmall size={12} className="mr-1 my-0.5" /> {recom}
              </p>
            ))}
          </div>
        ) : (
          <p className="text-xs text-gray-600 dark:text-gray-300">
            {recommendation}
          </p>
        )}
      </div>
    </div>
  );
};

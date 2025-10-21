import React from "react";

interface AnalysisCardProps {
  title: string;
  value: string;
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
  return (
    <div
      className={`w-full p-2 rounded-md ${
        bgColor === "green" ? "bg-green-500/30" : "bg-[#F4C5C5] "
      }`}
    >
      <div className="flex items-center justify-between">
        <h3
          className={`text-xs ${
            textColor === "green" ? "text-green-600" : "text-red-600/70"
          } font-semibold`}
        >
          {title}
        </h3>
        <div
          className={`text-xs ${
            textColor === "green" ? "text-green-600/90" : "text-red-600/70"
          } `}
        >
          {icon}
        </div>
      </div>
      <div className="flex flex-col item-start justify-center">
        <h3
          className={`text-xs ${
            textColor === "green" ? "text-green-600/90" : "text-red-600/70"
          } font-semibold`}
        >
          ${value}
        </h3>
        <p className="text-xs text-secondaryBlack/70">{recommendation}</p>
      </div>
    </div>
  );
};

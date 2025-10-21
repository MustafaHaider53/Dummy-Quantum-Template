import React from "react";
import { ArrowDown, Sparkles } from "lucide-react";
import Warning from "@/assets/dashboard/Warning";
import { type RiskItem } from "@/constants/ScenarioBuilder/ScenarioBuilder";

interface RiskAnalysisProps {
  risks: RiskItem[];
  onAdviceClick?: () => void;
  shadow?: string;
}

export const RiskAnalysis: React.FC<RiskAnalysisProps> = ({
  risks,
  onAdviceClick,
  shadow,
}) => {
  return (
    <div
      className={`${
        shadow
          ? "w-full"
          : " w-full rounded-lg bg-white dark:bg-lightBlack shadow-md sm:w-full "
      }   md:w-full p-4 space-y-4`}
    >
      <h2 className="text-sm md:text-lg font-semibold text-secondaryBlack dark:text-white mb-2">
        Risk Analysis
      </h2>

      {/* Render Risks */}
      {risks.map((risk, index) => (
        <div
          key={index}
          className={`rounded-md p-3 flex gap-2 items-start ${
            risk.type === "warning"
              ? "bg-yellow-100 dark:bg-darkSecondaryYellow text-yellow-800 dark:text-darkPrimaryYellow border border-yellow-200"
              : "bg-red-100 dark:bg-darkSecondaryRed text-red-600 dark:text-darkPrimaryRed border border-red-200 "
          }`}
        >
          {risk.type === "warning" ? (
            <div className="mt-0.5">
              <Warning />
            </div>
          ) : (
            <ArrowDown className="w-5 h-5 mt-0.5" />
          )}
          <div>
            <p className="font-semibold text-sm lg:text-base">{risk.title}</p>
            <p className="text-xs lg:text-sm dark:text-white text-dimSecondaryBlack">
              {risk.message}
            </p>
          </div>
        </div>
      ))}

      {/* Button */}
      <button
        onClick={onAdviceClick}
        className={`${
          onAdviceClick ? "block" : "hidden"
        } flex items-center justify-center gap-2 w-full bg-primaryBrown hover:bg-primaryBrown/80 text-white text-sm font-medium px-4 py-2 rounded-md transition-colors cursor-pointer`}
      >
        <Sparkles className="w-4 h-4" />
        Get AI Advice
      </button>
    </div>
  );
};

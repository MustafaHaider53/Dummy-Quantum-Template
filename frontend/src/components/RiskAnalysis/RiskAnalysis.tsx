import React from "react";
import { AlertTriangle, ArrowDownCircle, Sparkles } from "lucide-react";

interface RiskItem {
  type: "warning" | "danger";
  title: string;
  message: string;
}

interface RiskAnalysisProps {
  risks: RiskItem[];
  onAdviceClick?: () => void;
}

export const RiskAnalysis: React.FC<RiskAnalysisProps> = ({
  risks,
  onAdviceClick,
}) => {
  return (
    <div className="rounded-lg w-1/2 md:w-full">
      <div className="bg-white p-4 rounded-lg shadow-sm space-y-4">
        <h2 className="text-lg font-semibold text-gray-800 mb-2">
          Risk Analysis
        </h2>

        {/* Render Risks */}
        {risks.map((risk, index) => (
          <div
            key={index}
            className={`rounded-md p-3 flex gap-2 items-start ${
              risk.type === "warning"
                ? "bg-yellow-100 text-yellow-800 border border-yellow-200"
                : "bg-red-100 text-red-600 border border-red-200"
            }`}
          >
            {risk.type === "warning" ? (
              <AlertTriangle className="w-5 h-5 mt-1" />
            ) : (
              <ArrowDownCircle className="w-5 h-5 mt-1" />
            )}
            <div>
              <p className="font-semibold">{risk.title}</p>
              <p className="text-sm">{risk.message}</p>
            </div>
          </div>
        ))}

        {/* Button */}
        <button
          onClick={onAdviceClick}
          className="flex items-center justify-center gap-2 w-full bg-primaryBrown hover:bg-primaryBrown/80 text-white text-sm font-medium px-4 py-2 rounded-md transition-colors cursor-pointer"
        >
          <Sparkles className="w-4 h-4" />
          Get AI Advice
        </button>
      </div>
    </div>
  );
};

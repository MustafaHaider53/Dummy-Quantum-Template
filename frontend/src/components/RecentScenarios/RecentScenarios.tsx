import React from "react";
import {
  FileInput,
  CalendarDays,
  SquarePen,
  Building2,
  Trash2,
  Plus,
} from "lucide-react";
import { Button } from "../ui/button";
import { useNavigate } from "react-router-dom";

interface Scenario {
  id: string;
  name: string;
  propertyCount: number;
}

interface RecentScenariosProps {
  scenarios: Scenario[];
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
  onExport: (id: string) => void;
  onFilterClick?: () => void;
}

export const RecentScenarios: React.FC<RecentScenariosProps> = ({
  scenarios,
  onEdit,
  onDelete,
  onExport,
  onFilterClick,
}) => {
  const navigate = useNavigate();
  return (
    <div className="bg-white p-6 rounded-lg shadow-sm w-full mx-auto">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold text-secondaryBlack">
          All Scenarios
        </h2>
        <div className="flex items-center gap-2">
          <button
            onClick={onFilterClick}
            className="flex items-center gap-2 text-sm text-gray-600 bg-gray-100 border border-gray-300 rounded-md px-3 py-1.5 hover:bg-gray-200 transition"
          >
            Filter by date <CalendarDays className="w-4 h-4" />
          </button>
          <Button
            className="text-xs sm:text-sm cursor-pointer hover:bg-primaryBrown/80 bg-primaryBrown text-white"
            onClick={() => navigate("new-scenario")}
            variant="default"
          >
            <Plus className="w-4 sm:w-5" /> New Scenario
          </Button>
        </div>
      </div>

      <div className="space-y-3">
        {scenarios.map((scenario) => (
          <div
            key={scenario.id}
            className="bg-dimBrown/20  flex justify-between items-center p-4 rounded-md"
          >
            {/* Left */}
            <div className="flex items-center gap-3">
              <div className="bg-white p-2 rounded-md">
                <Building2 className="w-6 h-6 text-secondaryBlack" />
              </div>
              <div>
                <p className="font-medium text-secondaryBlack">
                  {scenario.name}
                </p>
                <p className="text-sm text-secondaryBlack/70">
                  {scenario.propertyCount} Property
                </p>
              </div>
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => onExport(scenario.id)}
                className="flex items-center gap-2 bg-primaryBrown hover:bg-primaryBrown/80 text-white text-sm font-medium px-3 py-2 rounded-md cursor-pointer"
              >
                <FileInput className="w-4 h-4" />
                Export Report
              </button>

              <button
                onClick={() => onEdit(scenario.id)}
                className="p-2 bg-white border border-gray-300 rounded-md hover:bg-gray-200 transition"
              >
                <SquarePen className="w-5 h-5 text-primaryBrown" />
              </button>

              <button
                onClick={() => onDelete(scenario.id)}
                className="p-2 bg-white hover:bg-pink-200 rounded-md transition"
              >
                <Trash2 className="w-5 h-5 text-red-600" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

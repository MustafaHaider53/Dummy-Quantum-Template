import React from "react";
import { FileText, CalendarDays, Pencil, Trash, Building2 } from "lucide-react";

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
  return (
    <div className="bg-white p-6 rounded-lg shadow-sm max-w-5xl mx-auto">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold text-gray-800">
          Recent Scenarios
        </h2>
        <button
          onClick={onFilterClick}
          className="flex items-center gap-2 text-sm text-gray-600 bg-gray-100 border border-gray-300 rounded-md px-3 py-1.5 hover:bg-gray-200 transition"
        >
          Filter by date <CalendarDays className="w-4 h-4" />
        </button>
      </div>

      <div className="space-y-3">
        {scenarios.map((scenario) => (
          <div
            key={scenario.id}
            className="bg-gray-100 flex justify-between items-center p-4 rounded-md"
          >
            {/* Left */}
            <div className="flex items-center gap-3">
              <div className="bg-white p-2 rounded-md">
                <Building2 className="w-6 h-6 text-gray-700" />
              </div>
              <div>
                <p className="font-semibold text-gray-800">{scenario.name}</p>
                <p className="text-sm text-gray-500">
                  {scenario.propertyCount} Property
                </p>
              </div>
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => onExport(scenario.id)}
                className="flex items-center gap-2 bg-[#A8927A] hover:bg-[#927B65] text-white text-sm font-medium px-3 py-1.5 rounded-md"
              >
                <FileText className="w-4 h-4" />
                Export Report
              </button>

              <button
                onClick={() => onEdit(scenario.id)}
                className="p-2 bg-white border border-gray-300 rounded-md hover:bg-gray-200 transition"
              >
                <Pencil className="w-4 h-4 text-gray-700" />
              </button>

              <button
                onClick={() => onDelete(scenario.id)}
                className="p-2 bg-pink-100 hover:bg-pink-200 rounded-md transition"
              >
                <Trash className="w-4 h-4 text-pink-600" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

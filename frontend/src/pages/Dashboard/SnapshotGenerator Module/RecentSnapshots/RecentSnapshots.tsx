import { useState } from "react";
import { FileInput, SquarePen, Trash2, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Outlet, useNavigate } from "react-router-dom";
import { Calendar22 } from "@/components/DatePicker/DatePicker";
import { useSnapshotStore } from "@/store/snpashotStore";
import { navIcons } from "@/assets/Navlinks/navlinksIcon";
export const RecentSnapshots = () => {
  const navigate = useNavigate();
  const { snapshots } = useSnapshotStore();
  const [filterDate, setFilterDate] = useState<string>("");
  const filteredScenarios = filterDate
    ? snapshots.filter((s) => s.date?.slice(0, 10) === filterDate)
    : snapshots;

  const handleCalendarChange = (date: string) => {
    setFilterDate(date);
  };

  const handleClear = () => {
    setFilterDate("");
  };

  const onEdit = (id: string) => navigate(`snapshot-details/:${id}`);
  const onDelete = (id: string) =>
    navigate(`/dashboard/scenarios-list/delete-scenario/${id}`);
  const onExport = (id: string) => navigate(`export-snapshot-report/${id}`);
  return (
    <div className="bg-white dark:bg-lightBlack  p-6 rounded-lg shadow-sm w-full mx-auto">
      <div className="flex flex-col sm:flex-row justify-between item-start sm:items-center mb-4">
        <h2 className="text-lg sm:text-2xl font-semibold text-secondaryBlack dark:text-white">
          All Snapshots
        </h2>
        <div className="flex flex-col sm:flex-row  sm:justify-end gap-2 w-full sm:w-auto mt-2 sm:mt-0 ">
          {filterDate && (
            <Button
              onClick={handleClear}
              className="text-xs sm:text-sm font-medium text-primaryBrown hover:text-white bg-white border border-primaryBrown hover:bg-primaryBrown/80  dark:text-white dark:bg-lightBlack dark:border-white"
            >
              Clear selected date
            </Button>
          )}
          <Calendar22 onChange={handleCalendarChange} value={filterDate} />
          <Button
            className="text-xs sm:text-sm font-medium hover:bg-primaryBrown/80 bg-primaryBrown text-white cursor-pointer"
            onClick={() => navigate("generate-report")}
          >
            <Plus className="w-4 sm:w-5" /> New Snapshot
          </Button>
        </div>
      </div>

      <div className="space-y-3">
        {filteredScenarios.length === 0 ? (
          <p>No scenarios found{filterDate ? " for the selected date" : ""}.</p>
        ) : (
          filteredScenarios.map((scenario) => (
            <div
              key={scenario.id}
              className="bg-dimBrown/20 dark:bg-upperBlack flex flex-col sm:flex-row justify-between items-start sm:items-center p-4 rounded-md"
            >
              <div className="flex items-center gap-3">
                <div className="bg-white dark:bg-white/10 p-2 rounded-md text-secondaryBlack dark:text-primaryBrown">
                  <navIcons.snapshot />
                </div>
                <div>
                  <p className="font-medium text-sm sm:text-base text-secondaryBlack dark:text-white">
                    {scenario.name}
                  </p>
                  <p className="text-xs sm:text-sm text-dimSecondaryBlack dark:text-white">
                    {scenario.propertyCount} Property
                  </p>
                </div>
              </div>
              <div className="flex justify-end items-center gap-2 w-full sm:w-auto mt-2 sm:mt-0 flex-wrap">
                <Button
                  onClick={() => onExport(scenario.id)}
                  className="flex items-center gap-2 bg-primaryBrown hover:bg-primaryBrown/80 text-white px-3 py-2 rounded-md cursor-pointer text-xs sm:text-sm"
                >
                  <FileInput className="w-4 h-4" />
                  Export Report
                </Button>

                <Button
                  onClick={() => onEdit(scenario.id)}
                  className="p-2 bg-white border border-gray-300 rounded-md hover:bg-gray-200 cursor-pointer dark:bg-white/10 dark:border-none"
                >
                  <SquarePen className="w-5 sm:w-8 h-5 sm:h-8 text-primaryBrown dark:text-white" />
                </Button>
                <Button
                  onClick={() => onDelete(scenario.id)}
                  className="p-2 bg-white hover:bg-red-100 rounded-md cursor-pointer dark:bg-white/10 dark:border-none"
                >
                  <Trash2 className="w-5 h-5 text-red-500" />
                </Button>
              </div>
            </div>
          ))
        )}
      </div>
      <Outlet />
    </div>
  );
};

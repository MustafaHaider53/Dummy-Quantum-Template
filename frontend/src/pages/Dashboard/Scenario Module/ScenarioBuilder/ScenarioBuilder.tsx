import { useState } from "react";
import { FinancialSummary } from "@/components/FinancialSummary/FinancialSummary";
import { PropertyForm } from "@/components/PropertyForm/PropertyForm";
import { navIcons } from "@/assets/Navlinks/navlinksIcon";
import { RiskAnalysis } from "@/components/RiskAnalysis/RiskAnalysis";
import { Button } from "@/components/ui/button";
import { ValueComparisonChart } from "@/components/ValueComparisonChart/ValueComparisonChart";
import { Outlet, useNavigate } from "react-router-dom";
import { FinancialSummaryItems } from "@/constants/ScenarioBuilder/ScenarioBuilder";
import { RiskAnalysisData } from "@/constants/ScenarioBuilder/ScenarioBuilder";
import { ArrowRightLeft, Copy, Plus } from "lucide-react";
export const ScenarioBuilder = () => {
  const navigate = useNavigate();

  // State for multiple properties
  const [properties, setProperties] = useState([{}]);
  const [currentPropertyIndex, setCurrentPropertyIndex] = useState(0);

  // Handler to add a new property and switch to it
  const handleAddProperty = () => {
    setProperties((prev) => [...prev, {}]);
    setCurrentPropertyIndex(properties.length);
  };

  // Handler to update property form data (optional, for real form)
  const handlePropertyChange = (data: any) => {
    setProperties((prev) =>
      prev.map((item, idx) => (idx === currentPropertyIndex ? data : item))
    );
  };

  // Handler to switch between properties (optional)
  const handleSwitchProperty = (idx: number) => {
    setCurrentPropertyIndex(idx);
  };

  return (
    <>
      {/* Main Scenario Builder layout */}
      <div>
        <header className="flex flex-col sm:flex-row md:flex-col lg:flex-row  justify-between sm:justify-start sm:items-cente mb-6">
          <div className="w-full sm:full">
            <h1 className="text-lg sm:text-2xl font-semibold text-secondaryBlack dark:text-white">
              Scenario Builder
            </h1>
            <p className="text-xs sm:text-sm text-dimSecondaryBlack dark:text-white">
              Build and analyze property investment scenarios with AI-powered
              insights. Market Analysis
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-2 w-full my-2 sm:items-center justify-end">
            <Button
              className="text-xs sm:text-sm cursor-pointer hover:bg-primaryBrown/80 hover:text-white dark:text-white dark:bg-lightBlack"
              onClick={() =>
                navigate("/dashboard/scenarios-list/clone-scenario")
              }
              variant="outline"
            >
              <Copy className="w-4 sm:w-5" />
              Clone
            </Button>
            <Button
              className="text-xs sm:text-sm cursor-pointer hover:bg-primaryBrown/80 hover:text-white dark:text-white dark:bg-lightBlack"
              onClick={() =>
                navigate("/dashboard/scenarios-list/compare-scenario")
              }
              variant="outline"
            >
              <ArrowRightLeft className="w-4 sm:w-5" />
              Compare
            </Button>
            <Button
              className="text-xs sm:text-sm cursor-pointer hover:bg-primaryBrown/80 bg-primaryBrown text-white"
              onClick={() => navigate("/dashboard/scenarios-list/new-scenario")}
              variant="default"
            >
              <Plus className="w-4 sm:w-5" /> New Scenario
            </Button>
          </div>
        </header>
      </div>
      {/* Add Property Button and Property Switcher */}
      <div className="w-full flex flex-col sm:flex-row justify-between items-star sm:items-center bg-white dark:bg-lightBlack shadow-md py-3 rounded-lg px-3 my-4">
        <div className="flex  items-center gap-4 overflow-x-auto scrollbar-hide w-[80%]">
          {/* Property Switcher Buttons */}
          <div className="flex items-center my-2 sm:my-0">
            {properties.map((_, idx) => (
              <button
                key={idx}
                className={`flex items-center gap-1 px-2 cursor-pointer py-2   text-sm font-semibold transition dark:text-white
                      ${
                        idx === currentPropertyIndex
                          ? "text-primaryBrown relative pb-4 after:content-[''] after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:w-16 after:border-b-2 after:border-primaryBrown dark:after:border-white "
                          : " text-secondarBlack border-primaryBrown "
                      }`}
                onClick={() => handleSwitchProperty(idx)}
                type="button"
              >
                <div className="text-primaryBrown dark:text-white">
                  <navIcons.scenario />
                </div>
                Property # {idx + 1}
              </button>
            ))}
          </div>
        </div>
        <Button
          className="bg-primaryBrown text-white px-4 py-2 rounded-md text-xs font-semibold hover:bg-primaryBrown/80 cursor-pointer"
          onClick={handleAddProperty}
          variant="default"
        >
          <Plus className="w-4 h-4 mr-1" /> Add Property
        </Button>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 lg:gap-4">
        <div className="col-span-2">
          {/* Pass property data and change handler to PropertyForm */}
          <PropertyForm
            key={currentPropertyIndex} // force remount for "refresh"
            value={properties[currentPropertyIndex]}
            onChange={handlePropertyChange}
          />
        </div>
        <div className="lg:col-span-1 space-y-4 my-4 lg:my-0">
          <div className="flex flex-col sm:flex-row lg:flex-col gap-4 ">
            <FinancialSummary data={FinancialSummaryItems} />
            <RiskAnalysis
              risks={RiskAnalysisData}
              onAdviceClick={() => navigate("/dashboard/scenarios-list/Ai-Advice-PopUP")}
            />
          </div>
          <div className="bg-white dark:bg-lightBlack rounded-lg shadow-sm p-2 w-full">
            <h3 className="text-secondaryBlack dark:text-white font-semibold my-2">
              Portfolio Projections
            </h3>
            <ValueComparisonChart
              labels={["Jan", "Feb", "Mar", "Apr", "May", "Jun"]}
              data={[10, 50, 90, 30, 20, 10]}
              yAxisTicks={[0, 20, 40, 60, 80, 100]}
              yAxisFormatter={(val) => val.toString()}
            />
          </div>
        </div>
      </div>

      <Outlet />
    </>
  );
};

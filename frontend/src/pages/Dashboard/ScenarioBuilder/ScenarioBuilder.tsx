import { FinancialSummary } from "@/components/FinancialSummary/FinancialSummary";
import { PropertyForm } from "@/components/PropertyForm/PropertyForm";
import { RecentScenarios } from "@/components/RecentScenarios/RecentScenarios";
import { RiskAnalysis } from "@/components/RiskAnalysis/RiskAnalysis";
import { Button } from "@/components/ui/button";
import { ValueComparisonChart } from "@/components/ValueComparisonChart/ValueComparisonChart";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
export const ScenarioBuilder = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const isScenarioListRoute = location.pathname.endsWith("scenarios-list");
  if (isScenarioListRoute) {
    return (
      <div className="w-full">
        <RecentScenarios
          scenarios={[
            { id: "1", name: "Scenario Name", propertyCount: 1 },
            { id: "2", name: "Scenario Name", propertyCount: 1 },
            { id: "3", name: "Scenario Name", propertyCount: 1 },
          ]}
          onEdit={(id) => console.log("Edit:", id)}
          onDelete={(id) => console.log("Delete:", id)}
          onExport={(id) => console.log("Export:", id)}
          onFilterClick={() => console.log("Filter clicked")}
        />
      </div>
    );
  }
  return (
    <>
      <div>
        <header className="flex flex-col sm:flex-row justify-between sm:items-center mb-6">
          <div className="w-full sm:w-auto">
            <h1 className="text-sm md:text-xl font-semibold text-secondaryBlack">
              Scenario Builder
            </h1>
            <p className="text-xs md:text-sm text-black/70">
              Build and analyze property investment scenarios with AI-powered
              insights.
              <br className="hidden sm:block" /> Market Analysis
            </p>
          </div>
          <div className="flex gap-2 items-center">
            <Button
              onClick={() => {
                navigate("scenarios-list");
              }}
              variant="outline"
              className="bg-transparent hover:text-white cursor-pointer hover:bg-primaryBrown/80 my-4 sm:my-0"
            >
              Recent Scenario
            </Button>
            <Button
              onClick={() => {
                navigate("compare-scenario");
              }}
              variant="outline"
              className="bg-transparent hover:text-white cursor-pointer hover:bg-primaryBrown/80 my-4 sm:my-0"
            >
              Compare
            </Button>
            <Button
              onClick={() => {
                navigate("new-scenario");
              }}
              variant="default"
              className="bg-primaryBrown hover:text-white cursor-pointer hover:bg-primaryBrown/80 my-4 sm:my-0"
            >
              + New Scenario
            </Button>
          </div>
        </header>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="col-span-2">
          <PropertyForm />
        </div>
        <div className="  lg:col-span-1 space-y-4">
          <div className="flex flex-row lg:flex-col gap-4">
            <FinancialSummary
              monthlyRepayment={3654}
              monthlyRent={2817}
              monthlyCashflow={-837}
              lvr={80}
            />
            <RiskAnalysis
              risks={[
                {
                  type: "warning",
                  title: "High LVR Warning",
                  message: "Consider larger deposit",
                },
                {
                  type: "danger",
                  title: "Negative Cashflow",
                  message: "Monthly shortfall of $837",
                },
              ]}
              onAdviceClick={() => {
                navigate("Ai-Advice-PopUP");
              }}
            />
          </div>
          <div className="bg-white rounded-lg shadow-sm p-2 w-full">
            <h3 className="text-secondaryBlack font-semibold my-2">Portfolio Projections</h3>
            <ValueComparisonChart />
          </div>
        </div>
      </div>

      <Outlet />
    </>
  );
};

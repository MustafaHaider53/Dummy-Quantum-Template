import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { ValueComparisonChart } from "@/components/ValueComparisonChart/ValueComparisonChart";
import { Camera, History } from "lucide-react";
import checkDots from "@/assets/dashboard/checkDots.svg";
import { Outlet, useNavigate } from "react-router-dom";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface PortfolioReport {
  title: string;
  value: string;
}
const PortfolioReport: PortfolioReport[] = [
  {
    title: "AI Estimate",
    value: "$875,000",
  },
  {
    title: "Bank Valuation",
    value: "$850,000",
  },
  {
    title: "Market Range",
    value: "$825K - $925K",
  },
  {
    title: "Market Range",
    value: "$825K - $925K",
  },
];
const reportType = [
  { id: "portfolio-summary", title: "Portfolio Summary" },
  { id: "performance-charts", title: "Performance Charts" },
  { id: "financial-overview", title: "Financial Overview" },
  { id: "risk-assessment", title: "Risk Assessment" },
  { id: "property-details", title: "Property Details" },
  { id: "recommendations", title: "Recommendations" },
];
export const SnapshotDetails = () => {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen">
      <header className="flex flex-col sm:flex-row justify-between sm:items-center mb-6">
        <div className="w-full sm:w-auto">
          <h1 className="text-lg sm:text-2xl font-semibold text-secondaryBlack dark:text-white">
            Snapshot Generator
          </h1>
          <p className="text-xs md:text-sm text-dimSecondaryBlack dark:text-white">
            Generate comprehensive portfolio reports and share with clients or
            advisors.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row my-2 sm:my-0 items-center  gap-2 ">
          <Button
            onClick={() => {
              navigate(-1);
            }}
            variant="outline"
            className="bg-transparent text-primaryBrown text-xs font-medium sm:text-sm hover:text-primaryBrown border border-primaryBrown cursor-pointer hover:bg-primaryBrown/10 w-full sm:w-auto dark:text-white dark:bg-darkBlack"
          >
            <History /> View History
          </Button>
          <Button
            onClick={() => {
              navigate("/dashboard/snapshot-list/generate-report");
            }}
            variant="default"
            className="bg-primaryBrown hover:text-white cursor-pointer text-xs sm:text-sm font-medium hover:bg-primaryBrown/80 w-full sm:w-auto"
          >
            <Camera /> Generate New
          </Button>
        </div>
      </header>

      <div className="bg-white dark:bg-lightBlack w-full p-6 rounded-lg shadow-sm mb-6">
        <div className="flex flex-col sm:flex-row justify-between sm:items-center mb-4 flex-wrap">
          <div>
            <h3 className="text-secondaryBlack dark:text-white text-lg font-semibold">
              Portfolio Report
              <p className="text-xs sm:text-sm text-dimSecondaryBlack dark:text-white font-normal">
                Generated on January 15, 2025
              </p>
            </h3>
          </div>
          <Select>
            <SelectTrigger className="w-auto sm:min-w-sm my-1 py-5 cursor-pointer rounded-lg outline-none focus:outline-none dark:text-white dark:bg-lightBlack dark:hover:bg-upperBlack">
              <SelectValue placeholder="123 Investment Property" />
            </SelectTrigger>
            <SelectContent className="dark:bg-lightBlack">
              <SelectItem
                className="cursor-pointer dark:focus:bg-upperBlack dark:text-white"
                value="scenarioA"
              >
                Scenario A
              </SelectItem>
              <SelectItem
                className="cursor-pointer dark:text-white dark:focus:bg-upperBlack"
                value="scenarioB"
              >
                Scenario B
              </SelectItem>
              <SelectItem
                className="cursor-pointer dark:text-white dark:focus:bg-upperBlack"
                value="scenarioC"
              >
                Scenario C
              </SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2  md:grid-cols-2 lg:grid-cols-4 gap-4">
          {PortfolioReport.map((metric, index) => (
            <Card
              key={index}
              className="bg-dimBrown/70 dark:bg-upperBlack dark:border-none"
            >
              <CardContent className="p-2 text-center sapce-y-1 md:space-y-2">
                <p className="text-xs  text-secondaryBlack dark:text-white">
                  {metric.title}
                </p>
                <p className="text-sm md:text-sm text-secondaryBlack font-semibold dark:text-white">
                  {metric.value}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="my-2 w-full h-auto">
          <ValueComparisonChart
            labels={["Jan", "Feb", "Mar", "Apr", "May"]}
            data={[10, 50, 90, 30, 20]}
            yAxisTicks={[0, 20, 40, 60]}
            yAxisFormatter={(val) => val.toString()}
            barWidth={0.7}
          />
        </div>
        <div className="flex flex-col md:flex-row justify-between items-start mt-6 md:gap-22">
          <div className="flex flex-col items-start w-full sm:w-1/2">
            <h3 className=" text-sm md:text-xl font-semibold text-secondaryBlack dark:text-white">
              Properties
            </h3>
            <div className="flex justify-between items-center w-full mb-2 text-xs sm:text-sm md:text-base">
              <p className="text-dimSecondaryBlack dark:text-white">
                123 Investment St, Sydney
              </p>
              <p className="text-secondaryBlack dark:text-white font-semibold">
                $850k
              </p>
            </div>
          </div>
          <div className="flex flex-col items-start w-full sm:w-1/2 ">
            <h3 className=" text-sm md:text-xl font-semibold dark:text-white text-secondaryBlack">
              Key Metrics
            </h3>
            <div className="flex justify-between items-center w-full mb-2 text-xs sm:text-sm md:text-base">
              <p className="text-dimSecondaryBlack dark:text-white">
                Total Equity
              </p>
              <p className="text-secondaryBlack font-semibold dark:text-white">
                $672K
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-white dark:bg-lightBlack w-full p-6 rounded-lg shadow-sm mb-6">
        <h3 className="text-secondaryBlack dark:text-white text-lg font-semibold">
          Report Sections
        </h3>
        <p className="text-xs md:text-sm text-black/70 dark:text-white">
          Select Report Sections.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 w-full my-4 gap-4 ">
          {reportType.map((item, index) => (
            <div
              key={index}
              className="flex items-center justify-between border p-4 rounded-md shadow-sm w-full dark:bg-lightBlack dark:border-white/10"
            >
              <div className="flex items-center gap-3">
                <Checkbox id={item.id} />
                <Label className="text-white" htmlFor={item.id}>
                  {item.title}
                </Label>
              </div>

              <img className="w-5" src={checkDots} alt="#" />
            </div>
          ))}
        </div>
      </div>
      <div className=" flex flex-col sm:flex-row items-center justify-end gap-2">
        <Button
          onClick={() => {
            navigate(-1);
          }}
          variant="outline"
          className="bg-transparent text-xs sm:text-sm text-primaryBrown hover:text-primaryBrown border border-primaryBrown cursor-pointer hover:bg-primaryBrown/10 w-full sm:w-auto dark:text-white dark:bg-lightBlack "
        >
          Cancel
        </Button>
        <Button
          onClick={() => {
            navigate("export-snapshot-report");
          }}
          variant="default"
          className="bg-primaryBrown text-xs sm:text-sm hover:text-white cursor-pointer hover:bg-primaryBrown/80 w-full sm:w-auto"
        >
          Export Snap
        </Button>
      </div>
      <Outlet />
    </div>
  );
};

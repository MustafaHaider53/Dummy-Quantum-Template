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
export const SnapshotDetails = () => {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen">
      <header className="flex flex-col sm:flex-row justify-between sm:items-center mb-6">
        <div className="w-full sm:w-auto">
          <h1 className="text-lg sm:text-2xl font-semibold text-secondaryBlack">
            Snapshot Generator
          </h1>
          <p className="text-xs md:text-sm text-dimSecondaryBlack">
            Generate comprehensive portfolio reports and share with clients or
            advisors.
            <br className="hidden sm:block" /> Market Analysis
          </p>
        </div>
        <div className="flex flex-col sm:flex-row my-2 sm:my-0 items-center gap-2">
          <Button
            onClick={() => {
              navigate(-1);
            }}
            variant="outline"
            className="bg-transparent text-primaryBrown text-xs font-medium sm:text-sm hover:text-primaryBrown border border-primaryBrown cursor-pointer hover:bg-primaryBrown/10 w-full sm:w-auto"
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

      <div className="bg-white w-full p-6 rounded-lg shadow-sm mb-6">
        <div className="flex flex-col sm:flex-row justify-between sm:items-center mb-4">
          <div>
            <h3 className="text-secondaryBlack text-lg font-semibold">
              Portfolio Report
              <p className="text-xs sm:text-sm text-dimSecondaryBlack font-normal">
                Generated on January 15, 2025
              </p>
            </h3>
          </div>
          <Select>
            <SelectTrigger className="w-auto sm:min-w-sm my-1 py-5 cursor-pointer rounded-lg outline-none focus:outline-none">
              <SelectValue placeholder="123 Investment Property" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem className="cursor-pointer" value="scenarioA">
                Scenario A
              </SelectItem>
              <SelectItem className="cursor-pointer" value="scenarioB">
                Scenario B
              </SelectItem>
              <SelectItem className="cursor-pointer" value="scenarioC">
                Scenario C
              </SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2  md:grid-cols-2 lg:grid-cols-4 gap-4">
          {PortfolioReport.map((metric, index) => (
            <Card key={index} className="bg-dimBrown/70">
              <CardContent className="p-2 text-center sapce-y-1 md:space-y-2">
                <p className="text-xs  text-black/50">{metric.title}</p>
                <p className="text-sm md:text-sm  font-semibold">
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
            <h3 className=" text-sm md:text-xl font-semibold text-secondaryBlack">
              Properties
            </h3>
            <div className="flex justify-between items-center w-full mb-2 text-xs sm:text-sm md:text-base">
              <p className="text-dimSecondaryBlack">
                123 Investment St, Sydney
              </p>
              <p className="text-secondaryBlack font-semibold">$850k</p>
            </div>
          </div>
          <div className="flex flex-col items-start w-full sm:w-1/2 ">
            <h3 className=" text-sm md:text-xl font-semibold text-secondaryBlack">
              Key Metrics
            </h3>
            <div className="flex justify-between items-center w-full mb-2 text-xs sm:text-sm md:text-base">
              <p className="text-dimSecondaryBlack">Total Equity</p>
              <p className="text-secondaryBlack font-semibold">$672K</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-white w-full p-6 rounded-lg shadow-sm mb-6">
        <h3 className="text-secondaryBlack text-lg font-semibold">
          Report Sections
        </h3>
        <p className="text-xs md:text-sm text-black/70">
          Select Report Sections.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 w-full my-4 gap-4 ">
          <div className="flex items-center justify-between border p-4 rounded-md shadow-sm w-full">
            <div className="flex items-center gap-3">
              <Checkbox id="portfolio-summary" />
              <Label htmlFor="portfolio-summary">Portfolio Summary</Label>
            </div>

            <img className="w-5" src={checkDots} alt="#" />
          </div>
          <div className="flex items-center justify-between border p-4 rounded-md shadow-sm w-full">
            <div className="flex items-center gap-3:">
              <Checkbox id="performance-charts" />
              <Label htmlFor="performance-charts">Performance Charts</Label>
            </div>

            <img className="w-5" src={checkDots} alt="#" />
          </div>
          <div className="flex items-center justify-between border p-4 rounded-md shadow-sm w-full">
            <div className="flex items-center gap-3">
              <Checkbox id="financial-overview" />
              <Label htmlFor="financial-overview">Financial Overview</Label>
            </div>

            <img className="w-5" src={checkDots} alt="#" />
          </div>
          <div className="flex items-center justify-between border p-4 rounded-md shadow-sm w-full">
            <div className="flex items-center gap-3">
              <Checkbox id="risk-assessment" />
              <Label htmlFor="risk-assessment">Risk Assessment</Label>
            </div>

            <img className="w-5" src={checkDots} alt="#" />
          </div>
          <div className="flex items-center justify-between border p-4 rounded-md shadow-sm w-full">
            <div className="flex items-center gap-3">
              <Checkbox id="property-details" />
              <Label htmlFor="property-details">Property Details</Label>
            </div>

            <img className="w-5" src={checkDots} alt="#" />
          </div>
          <div className="flex items-center justify-between border p-4 rounded-md shadow-sm w-full">
            <div className="flex items-center gap-3">
              <Checkbox id="recommendations" />
              <Label htmlFor="recommendations">Recommendations</Label>
            </div>

            <img className="w-5" src={checkDots} alt="#" />
          </div>
        </div>
      </div>
      <div className=" flex flex-col sm:flex-row items-center justify-end gap-2">
        <Button
          onClick={() => {
            navigate(-1);
          }}
          variant="outline"
          className="bg-transparent text-xs sm:text-sm text-primaryBrown hover:text-primaryBrown border border-primaryBrown cursor-pointer hover:bg-primaryBrown/10 w-full sm:w-auto "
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

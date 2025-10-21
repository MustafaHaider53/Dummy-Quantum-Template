// components/ValuationSummary.tsx

import { Card, CardContent } from "@/components/ui/card";
import { ValueComparisonChart } from "../ValueComparisonChart/ValueComparisonChart";

interface ValuationMetric {
  title: string;
  value: string;
  subtitle: string;
}

const valuationMetrics: ValuationMetric[] = [
  {
    title: "AI Estimate",
    value: "$875,000",
    subtitle: "Primary Valuation",
  },
  {
    title: "Bank Valuation",
    value: "$850,000",
    subtitle: "Conservative Est.",
  },
  {
    title: "Market Range",
    value: "$825K - $925K",
    subtitle: "Price Variance",
  },
];

export const ValuationSummary = () => {
  return (
    <div className="bg-white rounded-md shadow-md p-4">
      <h2 className="text-md text-secondaryBlack font-semibold mb-4">
        Valuation Summary
      </h2>
      <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-3 gap-4">
        {valuationMetrics.map((metric, index) => (
          <Card key={index} className="bg-dimBrown/70">
            <CardContent className="p-2 text-center sapce-y-1 md:space-y-2">
              <p className="text-xs  text-black/50">{metric.title}</p>
              <p className="text-sm md:text-sm  font-semibold">{metric.value}</p>
              <p className="text-xs  text-black/50">
                {metric.subtitle}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="md:col-span-3 my-4">
        <h4 className="text-md text-secondaryBlack font-semibold mb-4">
          Value Comparison Chart
        </h4>
        <ValueComparisonChart
          labels={["Jan", "Feb", "Mar", "Apr", "May", "Jun"]}
          data={[10, 50, 90, 30, 20, 10]}
          yAxisTicks={[0, 20, 40, 60, 80, 100]}
          yAxisFormatter={(val) => val.toString()}
          barWidth={0.7}
        />
      </div>
    </div>
  );
};

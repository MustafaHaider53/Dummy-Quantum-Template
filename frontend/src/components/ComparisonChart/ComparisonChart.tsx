import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Legend,
  Tooltip,
} from "recharts";

interface ChartData {
  year: number;
  [key: string]: number;
}

interface ComparisonChartProps {
  title: string;
  data: ChartData[];
}

const SCENARIO_COLORS = [
  "#F5B312",
  "#7E57C2",
  "#28C7B7",
  "#1F2937",
  "#EF4444",
  "#10B981",
  "#F59E0B",
  "#8B5CF6",
];

const formatYAxisTick = (v: number) => {
  const absV = Math.abs(v);
  const sign = v < 0 ? "-" : "";

  if (absV >= 1000000000) {
    return `${sign}${(absV / 1000000000).toFixed(1)}B`;
  }

  if (absV >= 1000000) {
    return `${sign}${(absV / 1000000).toFixed(1)}M`;
  }

  if (absV >= 1000) {
    return `${sign}${(absV / 1000).toFixed(0)}K`;
  }

  return `${sign}${absV.toFixed(0)}`;
};

const LegendContent = ({ payload }: any) => (
  <div className="flex justify-center items-center gap-4 mt-3 text-xs flex-wrap">
    {payload?.map((entry: any) => (
      <div key={entry.value} className="flex items-center gap-2">
        <span
          className="inline-block w-3 h-2 rounded-full"
          style={{ backgroundColor: entry.color }}
        />
        <span className="text-gray-600">{entry.value}</span>
      </div>
    ))}
  </div>
);

const TooltipContent = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white border border-gray-200 shadow-lg rounded-lg p-3 text-xs">
      <p className="font-semibold text-gray-700 mb-1">Year: {label}</p>
      {payload.map((p: any) => (
        <p key={p.name} className="flex items-center gap-2 text-gray-600">
          <span
            className="inline-block w-2 h-2 rounded-full"
            style={{ backgroundColor: p.color }}
          />
          {p.name}: {formatYAxisTick(p.value)}
        </p>
      ))}
    </div>
  );
};

export const ComparisonChart: React.FC<ComparisonChartProps> = ({
  title,
  data,
}) => {
  const scenarioKeys =
    data.length > 0 ? Object.keys(data[0]).filter((key) => key !== "year") : [];

  if (!data || data.length === 0 || scenarioKeys.length === 0) {
    return (
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <h3 className="text-gray-700 dark:text-white font-semibold mb-4 text-base">
          {title}
        </h3>
        <div className="h-64 flex items-center justify-center text-gray-500">
          No data available for this chart
        </div>
      </div>
    );
  }

  return (
    <div>
      <h3 className="text-gray-700 dark:text-white font-semibold mb-4 text-base">
        {title}
      </h3>

      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={data}
              margin={{ top: 8, right: 16, left: 0, bottom: 0 }}
            >
              <CartesianGrid
                strokeDasharray="1 1"
                stroke="#E5E7EB"
                horizontal
                vertical={false}
              />

              <XAxis
                dataKey="year"
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 11, fill: "#111827", fontWeight: 600 }}
                interval={0}
                height={20}
                tickMargin={12}
              />

              <YAxis
                axisLine={false}
                tickLine={false}
                domain={["auto", "auto"]}
                allowDecimals={false}
                width={70}
                tick={{ fontSize: 11, fill: "#6B7280", fontWeight: 500 }}
                tickFormatter={formatYAxisTick}
              />

              <Tooltip
                content={<TooltipContent />}
                cursor={{
                  stroke: "#D1D5DB",
                  strokeWidth: 1,
                  strokeDasharray: "3 3",
                }}
              />

              {scenarioKeys.map((key, index) => (
                <Line
                  key={key}
                  type="monotone"
                  dataKey={key}
                  stroke={SCENARIO_COLORS[index % SCENARIO_COLORS.length]}
                  strokeWidth={2}
                  dot={false}
                  activeDot={{
                    r: 4,
                    stroke: SCENARIO_COLORS[index % SCENARIO_COLORS.length],
                    strokeWidth: 2,
                    fill: "#fff",
                  }}
                />
              ))}

              <Legend
                content={(props) => <LegendContent {...props} />}
                wrapperStyle={{ paddingTop: 16 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

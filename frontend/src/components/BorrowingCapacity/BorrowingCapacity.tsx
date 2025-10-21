import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Line,
} from "recharts";
import { chartColors } from "@/constants/appConstants";
import { currencyFormat } from "@/utils/helperfunctions";

type ChartProps = {
  data: { year: number; value: number }[];
  title?: string;
};

export const BorrowingCapacity: React.FC<ChartProps> = ({ data }) => {
  const minValue = Math.min(...data.map((item) => item.value));
  const maxValue = Math.max(...data.map((item) => item.value));

  // Helper to map a value to SVG Y coordinate (for clipPath)
  function yScale(value: number): number {
    // AreaChart height is 220 (see ResponsiveContainer)
    const chartHeight = 220;
    // Y domain matches YAxis: ["dataMin", "auto"]
    const min = minValue;
    const max = maxValue;
    // Prevent division by zero
    if (max === min) return chartHeight / 2;
    // In SVG, y=0 is top, so invert
    return ((max - value) / (max - min)) * chartHeight;
  }

  return (
    <div className="p-4 bg-white rounded-xl shadow-md">
      <ResponsiveContainer width="100%" height={300}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="fillGradientBC" x1="0" y1="0" x2="0" y2="1">
              <stop
                offset="0%"
                stopColor={chartColors.line}
                stopOpacity={0.3}
              />
              <stop
                offset="100%"
                stopColor={chartColors.line}
                stopOpacity={0.05}
              />
            </linearGradient>
            <clipPath id="clip-between-lines">
              <rect
                x="0"
                y={yScale(maxValue)} // highest point (convert with chart's scale)
                width="100%"
                height={yScale(minValue) - yScale(maxValue)} // height between max & min
              />
            </clipPath>
          </defs>

          {/* Grid */}
          <CartesianGrid strokeDasharray="0" vertical={false} />

          {/* X & Y axis */}
          <XAxis
            dataKey="year"
            axisLine={false}
            tickLine={false}
            padding={{ left: 30, right: 30 }}
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            domain={["dataMin", "auto"]}
            padding={{ bottom: 30, top: 30 }}
            tickFormatter={(value) => `${(value / 1000000).toFixed(0)}M`}
          />

          {/* Tooltip */}
          <Tooltip
            content={({ payload }) => {
              if (payload && payload.length) {
                const { value } = payload[0].payload;
                return (
                  <div className="bg-[#F6F6F7] text-primaryGray1 p-4 rounded-xl text-center">
                    <p>Passive Income</p>

                    <p className="">{currencyFormat(value)}</p>
                  </div>
                );
              }
              return null;
            }}
            cursor={false}
            isAnimationActive={false}
          />

          {/* Gradient Area - clipped under the line */}
          <Area
            type="linear"
            dataKey="value"
            stroke="none"
            fill="url(#fillGradientBC)"
          />

          {/* Sharp line ON TOP of area (so gradient is clipped by line) */}
          <Line
            type="linear"
            dataKey="value"
            stroke={chartColors.line}
            strokeWidth={2}
            dot={(data) => {
              if (data.value === minValue || data.value === maxValue) {
                return (
                  <circle
                    cx={data.cx}
                    cy={data.cy}
                    r={5}
                    fill="#fff"
                    stroke={chartColors.line}
                    strokeWidth={2}
                  />
                );
              }
              // Always return a valid SVG element (invisible dot)
              return (
                <circle
                  cx={data.cx}
                  cy={data.cy}
                  r={0}
                  fill="none"
                  stroke="none"
                />
              );
            }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

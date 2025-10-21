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
          </defs>

          {/* Grid */}
          <CartesianGrid
            strokeDasharray="0"
            vertical={false}
            horizontal={false}
          />

          {/* X & Y axis */}
          <XAxis
            dataKey="year"
            axisLine={false}
            tickLine={false}
            padding={{ left: 30, right: 30 }}
            tick={{ fontSize: 12, fill: "#6b6b6b" }}
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            domain={["dataMin", "auto"]}
            padding={{ bottom: 20, top: 20 }}
            tick={{ fontSize: 12, fill: "#6b6b6b" }}
            tickFormatter={(value) => `${(value / 1000000).toFixed(0)}M`}
          />

          {/* Tooltip */}
          <Tooltip
            content={({ payload }) => {
              if (payload && payload.length) {
                const { value } = payload[0].payload;
                return (
                  <div className="bg-[#F6F6F7] text-primaryGray1 px-3 py-2 rounded-lg text-center shadow-md">
                    <p className="text-sm font-medium">Borrowing Capacity</p>
                    <p className="text-sm font-semibold">
                      {currencyFormat(value)}
                    </p>
                  </div>
                );
              }
              return null;
            }}
            cursor={false}
            isAnimationActive={false}
          />

          {/* Gradient Area */}
          <Area
            type="linear"
            dataKey="value"
            stroke="none"
            fill="url(#fillGradientBC)"
          />

          {/* Sharp line ON TOP of area */}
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
                    r={4} // 🔹 smaller dots
                    fill="#fff"
                    stroke={chartColors.line}
                    strokeWidth={2}
                  />
                );
              }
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

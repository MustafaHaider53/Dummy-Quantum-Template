import {
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  AreaChart,
  Area,
} from "recharts";
import { chartColors } from "@/constants/appConstants";
import { currencyFormat } from "@/utils/helperfunctions";

type ChartProps = {
  data: { year: number; value: number }[];
  title?: string;
};

export const MonthlySavings: React.FC<ChartProps> = ({ data }) => (
  <div className="p-4 bg-white rounded-xl shadow-md">
    <ResponsiveContainer width="100%" height={300}>
      <AreaChart data={data}>
        <defs>
          <linearGradient id="fillGradientMS" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={chartColors.line} stopOpacity={0.3} />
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
          tickFormatter={(value) => {
            // Force scaling by dividing by 10,000,000 for super large numbers
            if (value >= 10000000)
              return `${(value / 10000000).toFixed(0)}M`; // 10M
            // If value is larger than 1 million, show in 'M' format (e.g., 5M instead of 5000000)
            else if (value >= 1000000)
              return `${(value / 1000000).toFixed(0)}M`; // 1M
            // If value is larger than 1000, show in 'K' format (e.g., 5K instead of 5000)
            else if (value >= 1000) return `${(value / 1000).toFixed(0)}K`; // 1K
            return value.toString(); // For smaller values, show as is
          }}
        />

        {/* Tooltip */}
        <Tooltip
          content={({ payload }) => {
            const value = payload?.[0]?.payload?.value;
            return value !== undefined ? (
              <div className="bg-[#F6F6F7] text-primaryGray1 px-3 py-2 rounded-lg text-center shadow-md">
                <p className="text-sm font-medium">Monthly Savings</p>
                <p className="text-sm font-semibold">{currencyFormat(value)}</p>
              </div>
            ) : null;
          }}
          cursor={false}
          isAnimationActive={false}
        />

        {/* Gradient Area */}
        <Area
          type="linear"
          dataKey="value"
          stroke="none"
          fill="url(#fillGradientMS)"
        />

        {/* Line on top */}
        <Line
          type="linear"
          dataKey="value"
          stroke={chartColors.line}
          strokeWidth={2}
          dot={false}
        />
      </AreaChart>
    </ResponsiveContainer>
  </div>
);

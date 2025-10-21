import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import { chartColors } from "@/constants/appConstants";
import { currencyFormat } from "@/utils/helperfunctions";

type ChartProps = {
  data: { year: number; value: number }[];
  title?: string;
};

const formatYAxis = (value: number) => {
  if (value >= 1000000000) return `${(value / 1000000000).toFixed(1)}B`;
  if (value >= 1000000) return `${(value / 1000000).toFixed(1)}M`;
  if (value >= 1000) return `${(value / 1000).toFixed(1)}K`;
  return value.toString();
};

export const EquityPosition: React.FC<ChartProps> = ({ data }) => (
  <div className="p-4 bg-white rounded-xl shadow-md">
    <ResponsiveContainer width="100%" height={300} className="bg-white">
      <AreaChart data={data}>
        <defs>
          <linearGradient id="fillGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={chartColors.line} stopOpacity={0.3} />
            <stop
              offset="100%"
              stopColor={chartColors.line}
              stopOpacity={0.05}
            />
          </linearGradient>
        </defs>
        <CartesianGrid
          strokeDasharray="0"
          vertical={false}
          horizontal={false}
        />
        <XAxis
          dataKey="year"
          tickLine={false}
          axisLine={false}
          domain={["dataMin", "auto"]}
          tick={{ fontSize: 12, fill: "#6b6b6b" }}
          padding={{ left: 30, right: 30 }}
        />
        <YAxis
          tickLine={false}
          axisLine={false}
          tick={{ fontSize: 12, fill: "#6b6b6b" }}
          tickFormatter={formatYAxis}
        />
        <Tooltip
          content={({ payload }) => {
            if (payload && payload.length) {
              const { value } = payload[0].payload;
              return (
                <div className="bg-[#F6F6F7] text-primaryGray1 p-4 rounded-xl text-center">
                  <p>Equity Position</p>
                  <p className="">{currencyFormat(value)}</p>
                </div>
              );
            }
            return null;
          }}
          cursor={false}
          isAnimationActive={false}
        />
        <Area
          type="monotone"
          dataKey="value"
          stroke={chartColors.line}
          fill="url(#fillGradient)"
          strokeWidth={2}
        />
      </AreaChart>
    </ResponsiveContainer>
  </div>
);

import {
  AreaChart,
  Area,
  Line,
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

export const PassiveIncome: React.FC<ChartProps> = ({ data }) => (
  <div className="p-4 bg-white rounded-xl shadow-md">
    <ResponsiveContainer width="100%" height={300}>
      <AreaChart data={data}>
        {/* Gradient definition */}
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

        {/* Removed grid lines */}
        <CartesianGrid
          strokeDasharray="0"
          vertical={false}
          horizontal={false}
        />

        {/* X and Y axes without lines and zero, with added padding */}
        <XAxis
          dataKey="year"
          axisLine={false}
          tickLine={false}
          domain={["dataMin", "dataMax"]}
          padding={{ left: 30, right: 30 }}
        />
        <YAxis
          axisLine={false}
          tickLine={false}
          domain={["dataMin", "auto"]}
          padding={{ bottom: 30, top: 30 }}
        />

        {/* Tooltip customization */}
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
          cursor={false} // Prevent default cursor behavior
          isAnimationActive={false} // Optional: prevent tooltip animation
        />
        {/* Shaded area with gradient */}
        <Area
          type="monotone"
          dataKey="value"
          stroke={chartColors.line}
          fill="url(#fillGradient)"
          strokeWidth={2}
        />

        {/* Line with filled dots */}
        <Line
          type="monotone"
          dataKey="value"
          stroke={chartColors.line}
          dot={{
            stroke: chartColors.line,
            fill: chartColors.line,
            strokeWidth: 2,
            r: 4,
          }}
        />
      </AreaChart>
    </ResponsiveContainer>
  </div>
);

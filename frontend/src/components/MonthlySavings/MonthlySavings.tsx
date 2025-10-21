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

export const MonthlySavings: React.FC<ChartProps> = ({
  data,
  
}) => (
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
        <CartesianGrid strokeDasharray="3 3" vertical={false} />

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
          
        />

        {/* Tooltip */}
        <Tooltip
          content={({ payload }) => {
            const value = payload?.[0]?.payload?.value;
            return value !== undefined ? (
              <div className="bg-[#F6F6F7] text-primaryGray1 p-4 rounded-xl text-center">
                <p>Passive Income</p>
                <p>{currencyFormat(value)}</p>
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

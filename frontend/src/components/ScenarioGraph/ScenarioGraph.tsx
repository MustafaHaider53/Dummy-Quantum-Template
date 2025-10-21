"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

type GraphProps = {
  title: string;
  data: any[];
};

export const ScenarioGraph = ({ title, data }: GraphProps) => {
  return (
    <div className="w-full bg-white p-4 rounded-md shadow-sm">
      {/* Title OUTSIDE graph */}
      <h2 className="text-base sm:text-lg font-semibold text-secondaryBlack mb-2">
        {title}
      </h2>

      <ResponsiveContainer width="100%" height={280}>
        <LineChart
          data={data}
          margin={{ top: 10, right: 20, left: 0, bottom: 0 }}
        >
          {/* Grid */}
          <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />

          {/* X & Y Axis */}
          <XAxis dataKey="year" stroke="#9CA3AF" />
          <YAxis stroke="#9CA3AF" />

          {/* Tooltip */}
          <Tooltip
            contentStyle={{
              backgroundColor: "#fff",
              border: "1px solid #E5E7EB",
              borderRadius: "6px",
              fontSize: "12px",
            }}
          />

          {/* Legend */}
          <Legend verticalAlign="bottom" height={36} />

          {/* 4 lines (custom colors to match design) */}
          <Line
            type="monotone"
            dataKey="giddyUp"
            stroke="#FBBF24"
            strokeWidth={2}
            dot={false}
            name="Giddy Up"
          />
          <Line
            type="monotone"
            dataKey="oneX700k"
            stroke="#8B5CF6"
            strokeWidth={2}
            dot={false}
            name="1 x 700k"
          />
          <Line
            type="monotone"
            dataKey="yacht"
            stroke="#34D399"
            strokeWidth={2}
            dot={false}
            name="Yacht"
          />
          <Line
            type="monotone"
            dataKey="current"
            stroke="#111827"
            strokeWidth={2}
            dot={false}
            name="Current"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

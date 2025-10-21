import React from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
  type ChartOptions,
  type ChartData,
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

interface ValueComparisonChartProps {
  labels: string[]; // X-axis labels
  data: number[]; // Y-axis data values
  barColor?: string;
  barWidth?: number; // 0.1 to 1
  yAxisTicks?: number[]; // ⬅️ Your custom tick values
  yAxisFormatter?: (val: number) => string; // Optional label format
}

export const ValueComparisonChart: React.FC<ValueComparisonChartProps> = ({
  labels,
  data,
  barColor = "#9C7B6F",
  barWidth = 0.5,
  yAxisTicks,
  yAxisFormatter = (val) => `$${(val / 1000).toLocaleString()}K`,
}) => {
  const chartData: ChartData<"bar"> = {
    labels,
    datasets: [
      {
        label: "Value ($)",
        data,
        backgroundColor: barColor,
        borderRadius: 4,
        barPercentage: barWidth,
        categoryPercentage: barWidth,
      },
    ],
  };

  const options: ChartOptions<"bar"> = {
    responsive: true,
    plugins: {
      legend: { display: false },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          color: "#6B7280",
          callback: function (value: string | number) {
            const num = typeof value === "string" ? parseFloat(value) : value;
            return yAxisFormatter(num);
          },
        },
        ...(yAxisTicks && {
          min: Math.min(...yAxisTicks),
          max: Math.max(...yAxisTicks),
          ticks: {
            callback: function (value: string | number) {
              const num = typeof value === "string" ? parseFloat(value) : value;
              return yAxisFormatter(num);
            },
            stepSize: yAxisTicks[1] - yAxisTicks[0], // assumes uniform step
            color: "#6B7280",
          },
        }),
        grid: {
          display: false,
        },
      },
      x: {
        ticks: {
          color: "#6B7280",
        },
        grid: {
          display: false,
        },
      },
    },
  };

  return <Bar data={chartData} options={options} />;
};

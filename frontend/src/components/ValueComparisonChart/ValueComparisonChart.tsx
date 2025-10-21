// ValueComparisonChart.tsx

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
  type ChartOptions,
} from "chart.js";
import { Bar } from "react-chartjs-2";

// Register ChartJS components
ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

// Static chart data
const staticData = {
  labels: ["Bank", "AI Est.", "Market", "Low", "Medium", "High"],
  datasets: [
    {
      label: "Value ($)",
      data: [850000, 875000, 900000, 825000, 875000, 925000],
      backgroundColor: "#9C7B6F",
      borderRadius: 4,
    },
  ],
};

// Chart options with correct typing
const options: ChartOptions<"bar"> = {
  responsive: true,
  plugins: {
    legend: {
      display: false,
    },
  },
  scales: {
    y: {
      beginAtZero: true,
      ticks: {
        color: "#6B7280",
        callback: function (value: string | number) {
          const num = typeof value === "string" ? parseFloat(value) : value;
          return `$${(num / 1000).toLocaleString()}K`;
        },
      },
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

export const ValueComparisonChart = () => {
  return <Bar data={staticData} options={options} />;
};

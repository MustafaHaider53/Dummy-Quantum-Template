import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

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

const options = {
  responsive: true,
  plugins: {
    legend: { display: false },
  },
  scales: {
    y: {
      ticks: {
        callback: (value: number) => `$${(value / 1000).toLocaleString()}K`,
        color: "#6B7280",
      },
      beginAtZero: true,
      grid: { display: false },
    },
    x: {
      ticks: { color: "#6B7280" },
      grid: { display: false },
    },
  },
};

export const ValueComparisonChart = () => {
  return <Bar data={staticData} options={options} />;
};

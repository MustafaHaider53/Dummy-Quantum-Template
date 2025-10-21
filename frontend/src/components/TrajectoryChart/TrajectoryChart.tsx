// NetWorthChart.tsx
import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  Tooltip,
} from "chart.js";
import { Line } from "react-chartjs-2";
import { Card } from "@/components/ui/card"; // assuming you're using shadcn or custom Card

ChartJS.register(
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  Tooltip
);

const data = {
  labels: [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ],
  datasets: [
    {
      label: "Net Worth",
      data: [1100, 950, 1000, 400, 650, 800, 900, 700, 680, 900, 750, 880],
      borderColor: "#A17952",
      backgroundColor: "rgba(126, 126, 126, 0.2)", //  transparent fill color
      tension: 0.4,
      fill: true, //  enables area under line
      pointRadius: 4,
      pointHoverRadius: 6,
      pointBackgroundColor: "#555",
      pointHoverBackgroundColor: "#333",
    },
  ],
};

const options = {
  responsive: true,
  maintainAspectRatio: false as const,
  plugins: {
    legend: {
      display: false,
    },
    tooltip: {
      backgroundColor: "#444",
      titleColor: "#fff",
      bodyColor: "#fff",
      callbacks: {
        label: (context: any) => `$${context.formattedValue}`,
      },
    },
  },
  scales: {
    y: {
      beginAtZero: false,
      ticks: {
        callback: (value: any) => `$${value}`,
        color: "#7E7E7E",
      },
      grid: {
        display: false,
      },
    },
    x: {
      ticks: {
        color: "#7E7E7E",
      },
      grid: {
        display: false,
      },
    },
  },
};

export const NetWorthChart = () => {
  return (
    <div className="p-6 rounded-xl bg-white shadow-sm">
      <h2 className="text-sm font-semibold text-secondaryBlack">
        Net Worth Trajectory
      </h2>
      <p className="text-sm text-black/60">
        Here is your performance stats of each month
      </p>
      {/* Filter buttons (1M, 3M, etc.) */}
      <div className="flex justify-end  space-x-2 ">
        {["1M", "3M", "1Y", "5Y", "All"].map((label, idx) => (
          <button
            key={idx}
            className={`text-sm px-3 py-0.5 rounded-full border ${
              label === "1M"
                ? "bg-gray-400 text-white"
                : "bg-white text-gray-700 hover:bg-gray-100"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="h-[300px] w-full">
        <Line data={data} options={options} />
      </div>
    </div>
  );
};

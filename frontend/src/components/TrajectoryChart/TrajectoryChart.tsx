import { useState } from "react";
import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  Tooltip,
  type ChartData,
  type ChartDataset,
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  Tooltip
);

const fullData = [1100, 950, 1000, 400, 650, 800, 900, 700, 680, 900, 750, 880];
const fullLabels = [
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
];

const filterOptions: { label: string; months: number | "all" }[] = [
  { label: "1M", months: 1 },
  { label: "3M", months: 3 },
  { label: "1Y", months: 12 },
  { label: "5Y", months: 60 },
  { label: "All", months: "all" },
];

const getFilteredData = (months: number | "all") => {
  if (months === "all" || months >= fullData.length) {
    return { labels: fullLabels, data: fullData };
  }
  return {
    labels: fullLabels.slice(-months),
    data: fullData.slice(-months),
  };
};

export const NetWorthChart = () => {
  const [selected, setSelected] = useState("1M");

  // Simulate 5 years by repeating data
  const fiveYearData = Array(5).fill(fullData).flat().slice(-60);
  const fiveYearLabels = Array(5)
    .fill(fullLabels)
    .flat()
    .map((m, i) => `${m} '${19 + Math.floor(i / 12)}`);

  let chartLabels = fullLabels;
  let chartData = fullData;

  if (selected === "5Y") {
    chartLabels = fiveYearLabels;
    chartData = fiveYearData;
  } else {
    const filter = filterOptions.find((f) => f.label === selected);
    if (filter) {
      const filtered = getFilteredData(filter.months);
      chartLabels = filtered.labels;
      chartData = filtered.data;
    }
  }

  const data: ChartData<"line", number[], string> = {
    labels: chartLabels,
    datasets: [
      {
        label: "Net Worth",
        data: chartData,
        borderColor: "#A17952",
        backgroundColor: "rgba(126, 126, 126, 0.2)",
        tension: 0, // sharp lines
        fill: true,
        pointRadius: 4,
        pointHoverRadius: 6,
        pointBackgroundColor: "#555",
        pointHoverBackgroundColor: "#333",
        borderJoinStyle: "miter",
        stepped: false,
      } as ChartDataset<"line", number[]>,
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

  return (
    <div className="p-6 rounded-xl bg-white dark:bg-lightBlack shadow-sm">
      <h2 className="text-base sm:text-xl font-semibold text-secondaryBlack dark:text-white">
        Net Worth Trajectory
      </h2>
      <p className="text-xs text-dimSecondaryBlack dark:text-white">
        Here is your performance stats of each month
      </p>
      {/* Filter buttons (1M, 3M, etc.) */}
      <div className="flex justify-end flex-wrap space-y-1 space-x-2 ">
        {filterOptions.map((f) => (
          <button
            key={f.label}
            className={`text-sm px-3 py-0.5 rounded-full border ${
              selected === f.label
                ? "bg-gray-400 dark:bg-white/20 dark:border-none text-white"
                : "bg-white dark:bg-transparent text-gray-700 dark:text-white  hover:bg-gray-100"
            }`}
            onClick={() => setSelected(f.label)}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="h-[300px] w-full">
        <Line data={data} options={options} />
      </div>
    </div>
  );
};

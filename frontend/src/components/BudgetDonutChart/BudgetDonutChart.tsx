import React from "react";
import { Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  type ChartOptions,
  type ChartData,
} from "chart.js";
import { currencyFormat } from "@/utils/helperfunctions";
import { useTheme } from "@/components/ThemeProvider/ThemeProvider";

ChartJS.register(ArcElement, Tooltip, Legend);

interface BudgetDonutChartProps {
  incomes?: number;
  expenses?: number;
  surplus?: number | string;
}

const BudgetDonutChart: React.FC<BudgetDonutChartProps> = ({
  incomes,
  expenses,
  surplus,
}) => {
  const { theme } = useTheme();

  const income = incomes ?? 0;
  const expense = expenses ?? 0;
  const surplusValue = Number(surplus) ?? 0;

  const hasData = income !== 0 || expense !== 0 || surplusValue !== 0;

  const chartData: number[] = [income, expense, surplusValue];
  const chartLabels: string[] = ["Income", "Expenses", "Surplus"];
  const chartColors: string[] = ["#00C49F", "#FF8D8D", "#6366F1"]; // Green, Red, Indigo

  const data: ChartData<"doughnut"> = hasData
    ? {
        labels: chartLabels,
        datasets: [
          {
            label: "Budget",
            data: chartData,
            backgroundColor: chartColors,
            borderWidth: 6,
            borderColor: theme === "dark" ? "#252934" : "#ffffff",
            borderRadius: 8,
          },
        ],
      }
    : {
        labels: ["No Data"],
        datasets: [
          {
            label: "Empty",
            data: [1],
            backgroundColor: ["#E5E7EB"],
            borderWidth: 6,
            borderColor: theme === "dark" ? "#252934" : "#ffffff",
            borderRadius: 8,
          },
        ],
      };

  const options: ChartOptions<"doughnut"> = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: "50%",
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        enabled: true,
        backgroundColor: theme === "dark" ? "#1f2937" : "#ffffff",
        titleColor: theme === "dark" ? "#ffffff" : "#000000",
        bodyColor: theme === "dark" ? "#ffffff" : "#000000",
        borderColor: theme === "dark" ? "#374151" : "#e5e7eb",
        borderWidth: 1,
        padding: 12,
        displayColors: true,
        callbacks: {
          label: function (context) {
            const label = context.label || "";
            const value = context.parsed || 0;
            const total = context.dataset.data.reduce(
              (a: number, b: number) => a + b,
              0
            );
            const percentage =
              total > 0 ? ((value / total) * 100).toFixed(1) : "0";
            return `${label}: ${currencyFormat(value)} (${percentage}%)`;
          },
        },
      },
    },
  };

  return (
    <div className="flex items-center justify-between gap-2 w-full max-w-2xl">
      {/* Budget Breakdown Labels */}
      <div className="space-y-3 text-xs w-full">
        <div className="flex items-center text-[10px] text-dimSecondaryBlack dark:text-white">
          <span className="inline-block w-4 h-3 rounded bg-[#00C49F] mr-1" />
          <span className="font-medium">Income:</span>
          <span className="ml-1">{currencyFormat(income)}</span>
        </div>
        <div className="flex items-center text-[10px] text-dimSecondaryBlack dark:text-white">
          <span className="inline-block w-4 h-3 rounded bg-[#FF8D8D] mr-1" />
          <span className="font-medium">Expenses:</span>
          <span className="ml-1">{currencyFormat(expense)}</span>
        </div>
        <div className="flex items-center text-[10px] text-dimSecondaryBlack dark:text-white">
          <span className="inline-block w-4 h-3 rounded bg-[#6366F1] mr-1" />
          <span className="font-medium">Surplus:</span>
          <span className="ml-1">{currencyFormat(surplusValue)}</span>
        </div>
      </div>

      {/* Donut Chart Section */}
      <div className="relative w-35 h-35 flex-shrink-0">
        <Doughnut data={data} options={options} />
      </div>
    </div>
  );
};

export default BudgetDonutChart;

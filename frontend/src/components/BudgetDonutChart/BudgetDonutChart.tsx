// components/BudgetDonutChart.tsx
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
  available?: number | string;
}

const BudgetDonutChart: React.FC<BudgetDonutChartProps> = ({
  incomes,
  expenses,
  available,
}) => {
  const { theme } = useTheme();
  const income = incomes ?? 0;
  const expense = expenses ?? 0;
  const avail = Number(available) ?? 0;

 
  const isZero = income === 0 && expense === 0;

  const data: ChartData<"doughnut"> = isZero
    ? {
        labels: ["Available"],
        datasets: [
          {
            label: "Budget",
            data: [avail || 1], 
            backgroundColor: ["#A0AEC0"], 
            borderWidth: 6,
            borderColor: theme === "dark" ? "#252934" : "#ffffff",
            borderRadius: 8,
          },
        ],
      }
    : {
        labels: ["Expenses", "Income"],
        datasets: [
          {
            label: "Budget",
            data: [expense, income],
            backgroundColor: ["#FF8D8D", "#00C49F"],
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
      },
    },
  };

  return (
    <div className="flex items-center justify-between gap-2 w-full max-w-2xl">
      {/* Budget Breakdown Labels */}
      <div className="space-y-3 text-xs">
        <div className="flex justify-start items-center text-[10px] text-dimSecondaryBlack dark:text-white">
          <span className="inline-block w-4 h-3 rounded bg-primaryGreen mr-1" />
          Income: {currencyFormat(income)}
        </div>
        <div className="flex justify-start items-center text-[10px] text-dimSecondaryBlack dark:text-white">
          <span className="inline-block w-4 h-3 rounded bg-secondaryRed mr-1" />
          Expenses: {currencyFormat(expense)}
        </div>
        <div className="flex justify-start items-center text-[10px] text-dimSecondaryBlack dark:text-white">
          <span className="inline-block w-4 h-3 rounded bg-gray-400/70 mr-1" />
          Available: {currencyFormat(avail)}
        </div>
      </div>

      {/* Donut Chart Section */}
      <div className="relative w-35 h-35 overflow-auto">
        <Doughnut data={data} options={options} />
      </div>
    </div>
  );
};

export default BudgetDonutChart;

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

ChartJS.register(ArcElement, Tooltip, Legend);

interface BudgetDonutChartProps {
  income: number;
  expenses: number;
}

const BudgetDonutChart: React.FC<BudgetDonutChartProps> = ({
  income,
  expenses,
}) => {
  const available = income - expenses;

  const data: ChartData<"doughnut"> = {
    labels: ["Income", "Expenses", "Available"],
    datasets: [
      {
        label: "Budget",
        data: [expenses, income],
        backgroundColor: ["#FF8D8D", "#00C49F"],
        borderWidth: 6,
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
      <div className="space-y-3 text-xs text-secondaryBlack/60">
        <div className="flex justify-start items-center text-[10px] text-dimSecondaryBlack">
          <span className="inline-block w-4 h-3 rounded bg-primaryGreen mr-1" />
          Income: ${income.toLocaleString()}
        </div>
        <div className="flex justify-start items-center text-[10px] text-dimSecondaryBlack">
          <span className="inline-block w-4 h-3 rounded bg-secondaryRed mr-1" />
          Expenses: ${expenses.toLocaleString()}
        </div>
        <div className="flex justify-start items-center text-[10px] text-dimSecondaryBlack">
          <span className="inline-block w-4 h-3 rounded bg-gray-400/70 mr-1" />
          Available: ${available.toLocaleString()}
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

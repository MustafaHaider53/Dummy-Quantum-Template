import type { getbudgetSummaryResponse } from "@/services/budgetingServices";
import dashboardIcons from "@/assets/dashboard/dashboardIcons";
export interface BudgetCardStatic {
  key: keyof getbudgetSummaryResponse;
  title: string;
  value: string;
  classes: string;
  icon: React.ReactNode;
}

export interface AnalysisCardStatic {
  title: string;
  value: string;
  recommendation: string;
  icon: React.ReactNode;
  bgColor: string;
  textColor: string;
}

export const budgetCardData: BudgetCardStatic[] = [
  {
    key: "total_income",
    title: "Total Income",
    value: "10,900",
    classes: "text-primaryGreen",
    icon: <dashboardIcons.Income />,
  },
  {
    key: "total_expense",
    title: "Total Expenses",
    value: "8,720",
    classes: "text-secondaryRed",
    icon: <dashboardIcons.Expense />,
  },
  {
    key: "surplus",
    title: "Monthly Surplus",
    value: "4,450",
    classes: "text-primaryBrown",
    icon: <dashboardIcons.Surplus />,
  },
  {
    key: "available_investable",
    title: "Available Investment",
    value: "3,730",
    classes: "text-primaryGreen",
    icon: <dashboardIcons.Investment />,
  },
];

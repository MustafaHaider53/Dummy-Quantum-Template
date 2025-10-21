import { TrendingUp, TrendingDown, ChartNoAxesCombined } from "lucide-react";
import { PiCurrencyCircleDollarLight } from "react-icons/pi";
import { FaCheckCircle } from "react-icons/fa";

export interface BudgetField {
  label: string;
  value: string;
  isEditing: boolean;
}

export const defaultIncomeFields: BudgetField[] = [
  { label: "Primary Income Source", value: "", isEditing: false },
  { label: "Passive Income Source", value: "", isEditing: false },
  { label: "Prime Salary", value: "", isEditing: false },
];

export const defaultExpenseFields: BudgetField[] = [
  { label: "Rent / Mortgage", value: "", isEditing: false },
  { label: "Utilities", value: "", isEditing: false },
  { label: "Groceries", value: "", isEditing: false },
];

export interface BudgetCardStatic {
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
    title: "Total Income",
    value: "10,900",
    classes: "text-primaryGreen",
    icon: <TrendingUp />,
  },
  {
    title: "Total Expenses",
    value: "8,720",
    classes: "text-secondaryRed",
    icon: <TrendingDown />,
  },
  {
    title: "Monthly Surplus",
    value: "4,450",
    classes: "text-primaryBrown",
    icon: <PiCurrencyCircleDollarLight />,
  },
  {
    title: "Available Investment",
    value: "3,730",
    classes: "text-primaryGreen",
    icon: <ChartNoAxesCombined />,
  },
];

export const analysisCardData: AnalysisCardStatic[] = [
  {
    title: "Monthly Surplus",
    value: "3730",
    recommendation: "Great for property investment!",
    icon: <FaCheckCircle className="text-2xl" />,
    bgColor: "green",
    textColor: "green",
  },
];

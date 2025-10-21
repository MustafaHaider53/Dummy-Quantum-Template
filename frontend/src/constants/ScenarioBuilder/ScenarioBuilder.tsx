export type SummaryItem = {
  label: string;
  value: number;
  isCurrency?: boolean;
  isPercentage?: boolean;
};
export const FinancialSummaryItems = [
  { label: "Monthly Repayment", value: 1500, isCurrency: true },
  { label: "Monthly Rent", value: 2500, isCurrency: true },
  { label: "Monthly Cashflow", value: -500, isCurrency: true },
  { label: "LVR", value: 75, isPercentage: true },
];

export type RiskItem = {
  type: "warning" | "danger";
  title: string;
  message: string;
};
export const RiskAnalysisData: RiskItem[] = [
  {
    type: "warning",
    title: "High LVR Warning",
    message: "Consider larger deposit",
  },
  {
    type: "danger",
    title: "Negative Cashflow",
    message: "Monthly shortfall of $837",
  },
];

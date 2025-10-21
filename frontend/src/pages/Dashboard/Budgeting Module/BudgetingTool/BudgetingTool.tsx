import { BudgetCard } from "@/components/BudgetCard/BudgetCard";
import { BudgetInputRow } from "@/components/BudgetInputRow/BudgetInputRow";
import { ArrowUp, ArrowDown, FileInput, Megaphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import BudgetDonutChart from "@/components/BudgetDonutChart/BudgetDonutChart";
import { AnalysisCard } from "@/components/AnalysisCard/AnalysisCard";
import { budgetCardData } from "../../../../constants/BudgetingToolData/budgetData";
import Skeleton from "react-loading-skeleton";
import { FaCheckCircle } from "react-icons/fa";
import { TriangleAlert, BellRing } from "lucide-react";
import { DialogBox } from "@/components/Dialog/Dialog";
import { AddIncomeSource } from "@/modals/AddIncomeSource/AddIncomeSource";
import { AddNewExpense } from "@/modals/AddNewExpense/AddNewExpense";
import { useBudgetingTool } from "./useBudgetingTool";

export const BudgetingTool = () => {
  const {
    theme,
    summary,
    incomes,
    expenses,
    frequency,
    viewAll,
    incomeModal,
    expenseModal,
    handleEditIncome,
    handleAddExpense,
    handleAddIncome,
    handleCloseExpenseModal,
    handleEditExpense,
    handleCloseIncomeModal,
    setFrequency,
    handleViewAll,
    handleDeleteIncome,
    handleDeleteExpense,
    handleBankImport,
  } = useBudgetingTool();
  console.log(summary);
  return (
    <div className="min-h-screen space-y-6">
      {/* Header */}
      <div className="text-secondaryBlack dark:text-white mt-4">
        <h1 className="text-lg sm:text-2xl font-semibold">Budgeting Tool</h1>
        <p className="text-xs sm:text-sm text-dimSecondaryBlack dark:text-white">
          Track your Income, Expenses, and Investment Capacity.
        </p>
      </div>

      {/* Top summary cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
        {summary
          ? budgetCardData.map((data, index) => (
              <BudgetCard
                key={index}
                title={data.title}
                value={summary?.[data.key]?.toString() ?? ""}
                className={data.classes}
                icon={data.icon}
              />
            ))
          : budgetCardData.map((_, index) => (
              <Skeleton
                key={index}
                className="w-[60px] h-[120px] "
                baseColor={theme === "light" ? "#E5E7EB" : "#374151"}
                highlightColor={theme === "light" ? "#F3F4F6" : "#4B5563"}
              />
            ))}
      </div>

      {/* Income & Expense Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
        {/* Main Entry Form */}
        <div className="bg-white dark:bg-lightBlack rounded-lg px-4 py-2 col-span-2">
          {/* Section header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between">
            <h2 className="text-base sm:text-xl font-semibold text-secondaryBlack dark:text-white my-4">
              Income & Expenses
            </h2>
            {/* Monthly / Yearly toggle */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-2">
              <Button
                type="button"
                className={`cursor-pointer hover:bg-primaryBrown/70 hover:text-white text-xs sm:w-1/2 ${
                  frequency === "Monthly"
                    ? "bg-primaryBrown text-white"
                    : "bg-transparent text-primaryBrown border border-primaryBrown dark:border-white dark:text-white"
                }`}
                onClick={() =>
                  setFrequency(frequency === "Monthly" ? "Yearly" : "Monthly")
                }
              >
                Monthly
              </Button>
              <Button
                type="button"
                className={`cursor-pointer hover:bg-primaryBrown/70 hover:text-white hover:border-none text-xs sm:w-1/2 ${
                  frequency === "Yearly"
                    ? "bg-primaryBrown text-white"
                    : "bg-transparent text-primaryBrown border border-primaryBrown dark:border-white dark:text-white"
                }`}
                onClick={() =>
                  setFrequency(frequency === "Monthly" ? "Yearly" : "Monthly")
                }
              >
                Yearly
              </Button>
            </div>
          </div>

          <div>
            {/* INCOME LIST */}
            <div className="my-3">
              <div className="flex items-center gap-1 mb-3 justify-between">
                <div className="flex items-center">
                  <ArrowUp className="size-4 text-primaryGreen" />
                  <h3 className="text-xs sm:text-base font-medium text-secondaryBlack dark:text-white">
                    Income Sources
                  </h3>
                </div>
                <h3
                  onClick={() => {
                    handleViewAll("income", incomes?.length ?? 0);
                  }}
                  className="text-xs sm:text-sm font-semibold text-primaryBrown  hover:text-primaryBrown/80 underline cursor-pointer"
                >
                  {viewAll.income === 3 ? "View All" : "View Less"}
                </h3>
              </div>

              {incomes === undefined ? (
                Array(3)
                  .fill(null)
                  .map((_, index) => (
                    <Skeleton
                      key={index}
                      className="w-[60px] h-[60px] my-2"
                      baseColor={theme === "light" ? "#E5E7EB" : "#374151"}
                      highlightColor={theme === "light" ? "#F3F4F6" : "#4B5563"}
                    />
                  ))
              ) : incomes.length === 0 ? (
                <p className="text-secondaryBlack dark:text-white text-sm my-2">
                  Please add a new income.
                </p>
              ) : (
                [...incomes]
                  .reverse()
                  .slice(0, viewAll.income)
                  .map((item, index) => (
                    <BudgetInputRow
                      key={index}
                      value={item.amount}
                      label={item.name}
                      onClickEdit={() => handleEditIncome(item.id!)}
                      onDelete={() => handleDeleteIncome(item.id!)}
                    />
                  ))
              )}

              <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-sm sm:text-base">
                <DialogBox
                  isOpen={incomeModal.isOpen}
                  title={
                    incomeModal.id
                      ? "Update Income Source"
                      : "Add New Income Source"
                  }
                  description="Track your Income, Expenses, and Investment Capacity."
                  showCloseButton={true}
                  toggleButton={handleCloseIncomeModal}
                >
                  <AddIncomeSource
                    id={incomeModal.id}
                    toggleButton={handleCloseIncomeModal}
                  />
                </DialogBox>
                <Button
                  onClick={handleAddIncome}
                  variant="default"
                  className="w-full sm:w-1/2 hover:bg-primaryBrown/80 hover:text-white cursor-pointer py-6 bg-primaryBrown border-dashed text-white text-sm sm:text-base font-normal"
                >
                  + Add Income Source
                </Button>
                <Button
                  onClick={handleBankImport}
                  variant="outline"
                  className="w-full sm:w-1/2 bg-transparent hover:bg-primaryBrown/10 hover:text-primaryBrown cursor-pointer py-6 border border-primaryBrown border-dashed text-primaryBrown dark:bg-transparent dark:text-white text-sm sm:text-base font-normal"
                >
                  <FileInput className="size-6" /> Import From Bank
                </Button>
              </div>
            </div>

            <div className="border-b border-black/10 my-4" />

            {/* EXPENSE LIST */}
            <div className="my-3">
              <div className="flex items-center gap-1 mb-3 justify-between">
                <div className="flex items-center">
                  <ArrowDown className="size-4 text-secondaryRed" />
                  <h3 className="text-xs sm:text-base font-medium text-secondaryBlack dark:text-white">
                    {frequency} Expenses
                  </h3>
                </div>
                <h3
                  onClick={() => {
                    handleViewAll("expense", expenses?.length ?? 0);
                  }}
                  className="text-xs sm:text-sm font-semibold text-primaryBrown hover:text-primaryBrown/80 underline cursor-pointer"
                >
                  {viewAll.expense === 3 ? "View All" : "View Less"}
                </h3>
              </div>

              {expenses === undefined ? (
                Array(3)
                  .fill(null)
                  .map((_, index) => (
                    <Skeleton
                      key={index}
                      className="w-[60px] h-[60px] my-2"
                      baseColor={theme === "light" ? "#E5E7EB" : "#374151"}
                      highlightColor={theme === "light" ? "#F3F4F6" : "#4B5563"}
                    />
                  ))
              ) : expenses.length === 0 ? (
                <p className="text-secondaryBlack dark:text-white text-sm my-2">
                  Please add a new expense.
                </p>
              ) : (
                [...expenses]
                  .reverse()
                  .slice(0, viewAll.expense)
                  .map((item, index) => (
                    <BudgetInputRow
                      key={index}
                      value={item.amount}
                      label={item.name}
                      onClickEdit={() => handleEditExpense(item.id!)}
                      onDelete={() => handleDeleteExpense(item.id!)}
                    />
                  ))
              )}

              <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-sm sm:text-base">
                <DialogBox
                  isOpen={expenseModal.isOpen}
                  title={expenseModal.id ? "Update Expense" : "Add New Expense"}
                  description="Add to stay on track with your monthly budget."
                  showCloseButton={true}
                  toggleButton={handleCloseExpenseModal}
                >
                  <AddNewExpense
                    id={expenseModal.id}
                    toggleButton={handleCloseExpenseModal}
                  />
                </DialogBox>
                <Button
                  onClick={handleAddExpense}
                  className="w-full sm:w-1/2 bg-primaryBrown hover:bg-primaryBrown/80 cursor-pointer py-6 text-sm sm:text-base font-normal"
                >
                  + Add New Expense
                </Button>
                <Button
                  onClick={handleBankImport}
                  variant="outline"
                  className="w-full sm:w-1/2 bg-transparent hover:bg-primaryBrown/10 hover:text-primaryBrown cursor-pointer py-6 border border-primaryBrown border-dashed text-primaryBrown dark:bg-transparent dark:text-white text-sm sm:text-base font-normal"
                >
                  <FileInput className="size-6" /> Import From Bank
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Right‑hand widgets */}
        <div className="col-span-1">
          <div className="flex flex-col   w-full gap-4">
            <div className="p-4 bg-white dark:bg-lightBlack rounded-md col-span-1 h-[230px] mb-4 w-full ">
              <h2 className="text-base sm:text-xl font-semibold my-4 text-secondaryBlack dark:text-white">
                Budget Breakdown
              </h2>
              {summary ? (
                <BudgetDonutChart
                  incomes={summary?.total_income}
                  expenses={summary?.total_expense}
                  available={summary?.available_investable}
                />
              ) : (
                <Skeleton
                  className="w-[60px] h-[120px] "
                  baseColor={theme === "light" ? "#E5E7EB" : "#374151"}
                  highlightColor={theme === "light" ? "#F3F4F6" : "#4B5563"}
                />
              )}
            </div>
            <div className="p-4 bg-white dark:bg-lightBlack rounded-md col-span-1  w-full ">
              <h2 className="text-base sm:text-xl font-semibold my-4 text-secondaryBlack dark:text-white">
                Investment Capacity
              </h2>
              {summary ? (
                <div className="flex flex-col  gap-2">
                  <AnalysisCard
                    title={"Monthly Surplus"}
                    value={summary?.surplus}
                    icon={<FaCheckCircle className="text-2xl" />}
                    recommendation={summary.analysis.summary}
                    bgColor={"green"}
                    textColor={"green"}
                  />
                  {/* Show Warnings only if present */}
                  {summary.analysis.warnings &&
                    summary.analysis.warnings.length > 0 && (
                      <AnalysisCard
                        title="Warnings"
                        icon={<TriangleAlert className="text-2xl" />}
                        recommendation={summary.analysis.warnings}
                        bgColor="yellow"
                        textColor="yellow"
                      />
                    )}

                  {/* Show Suggestions only if present */}
                  {summary.analysis.suggestions &&
                    summary.analysis.suggestions.length > 0 && (
                      <AnalysisCard
                        title="Suggestions"
                        icon={<BellRing className="text-2xl" />}
                        recommendation={summary.analysis.suggestions}
                        bgColor="gray"
                        textColor="brown"
                      />
                    )}
                  <AnalysisCard
                    title="Disclaimer"
                    icon={<Megaphone className="text-2xl" />}
                    recommendation={
                      "We do not hold an Australian Financial Services (AFS) licence. This is general information only and not financial advice."
                    }
                    bgColor="gray"
                    textColor="brown"
                  />
                </div>
              ) : (
                <Skeleton
                  className="w-[60px] h-[120px]"
                  baseColor={theme === "light" ? "#E5E7EB" : "#374151"}
                  highlightColor={theme === "light" ? "#F3F4F6" : "#4B5563"}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

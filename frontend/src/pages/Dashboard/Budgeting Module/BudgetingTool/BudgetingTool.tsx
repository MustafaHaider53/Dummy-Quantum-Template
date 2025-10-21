import { useForm, useFieldArray } from "react-hook-form";
import { BudgetCard } from "@/components/BudgetCard/BudgetCard";
import { BudgetInputRow } from "@/components/BudgetInputRow/BudgetInputRow";
import { ArrowUp, ArrowDown, FileInput } from "lucide-react";
import { Button } from "@/components/ui/button";
import BudgetDonutChart from "@/components/BudgetDonutChart/BudgetDonutChart";
import { AnalysisCard } from "@/components/AnalysisCard/AnalysisCard";

import {
  type BudgetField,
  defaultIncomeFields,
  defaultExpenseFields,
  budgetCardData,
  analysisCardData,
} from "../../../../constants/BudgetingToolData/budgetData";
import { Outlet, useNavigate } from "react-router-dom";

type FormValues = {
  /** NEW: track whether user is working with monthly or yearly numbers */
  period: "monthly" | "yearly";
  income: BudgetField[];
  expenses: BudgetField[];
};

export const BudgetingTool = () => {
  const navigate = useNavigate();
  const { control, handleSubmit, reset, register, getValues, setValue, watch } =
    useForm<FormValues>({
      defaultValues: {
        period: "monthly", // default active tab
        income: defaultIncomeFields,
        expenses: defaultExpenseFields,
      },
    });

  // Watch the selected period so we can style the buttons
  const period = watch("period");

  // income helpers
  const {
    fields: incomeFields,
    // append: appendIncome,
    update: updateIncome,
  } = useFieldArray({ control, name: "income" });

  // expense helpers
  const {
    fields: expenseFields,
    // append: appendExpense,
    update: updateExpense,
  } = useFieldArray({ control, name: "expenses" });

  /** Toggle helpers keep the two lists isolated */
  const toggleIncomeEdit = (index: number) => {
    const item = getValues(`income.${index}`);
    updateIncome(index, { ...item, isEditing: !item.isEditing });
  };
  const toggleExpenseEdit = (index: number) => {
    const item = getValues(`expenses.${index}`);
    updateExpense(index, { ...item, isEditing: !item.isEditing });
  };
  const handleAddIncome = () => {
    navigate("add-income-source");
  };
  const handleAddExpense = () => {
    navigate("add-expense");
  };
  const onSubmit = (data: FormValues) => {
    // merge numeric totals or send to backend here
    console.log("Form Submitted:", data);
  };

  const handleReset = () => reset(); // resets every field, including period

  /* ---------- UI ---------- */
  return (
    <div className="min-h-screen space-y-6">
      {/* Header */}
      <div className="text-secondaryBlack mt-4">
        <h1 className="text-lg sm:text-2xl font-semibold">Budgeting Tool</h1>
        <p className="text-xs sm:text-sm text-dimSecondaryBlack">
          Track your Income, Expenses, and Investment Capacity.
        </p>
      </div>

      {/* Top summary cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
        {budgetCardData.map((data, index) => (
          <BudgetCard
            key={index}
            title={data.title}
            value={data.value}
            className={data.classes}
            icon={data.icon}
          />
        ))}
      </div>

      {/* Income & Expense Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {/* Main Entry Form */}
        <div className="bg-white rounded-lg px-4 py-2 col-span-2">
          {/* Section header */}
          <div className="flex items-center justify-between">
            <h2 className="text-base sm:text-xl font-semibold text-secondaryBlack my-4">
              Income & Expenses
            </h2>
            {/* Monthly / Yearly toggle */}
            <div className="flex items-center gap-2">
              <Button
                type="button"
                className={`cursor-pointer hover:bg-primaryBrown/70 hover:text-white text-xs w-1/2 ${
                  period === "monthly"
                    ? "bg-primaryBrown text-white"
                    : "bg-transparent text-primaryBrown border border-primaryBrown"
                }`}
                onClick={() => setValue("period", "monthly")}
              >
                Monthly
              </Button>
              <Button
                type="button"
                className={`cursor-pointer hover:bg-primaryBrown/70 hover:text-white hover:border-none text-xs w-1/2 ${
                  period === "yearly"
                    ? "bg-primaryBrown text-white"
                    : "bg-transparent text-primaryBrown border border-primaryBrown"
                }`}
                onClick={() => setValue("period", "yearly")}
              >
                Yearly
              </Button>
            </div>
          </div>

          <form onSubmit={handleSubmit(onSubmit)}>
            {/* Hidden input so period is part of the payload */}
            <input type="hidden" {...register("period")} />

            {/* INCOME LIST */}
            <div className="my-3">
              <div className="flex items-center gap-1 mb-3 justify-between">
                <div className="flex items-center">
                  <ArrowUp className="size-4 text-primaryGreen" />
                  <h3 className="text-xs sm:text-base font-medium text-secondaryBlack">
                    Income Sources
                  </h3>
                </div>
                <h3 className="text-xs sm:text-sm font-semibold text-primaryBrown underline cursor-pointer">
                  View All
                </h3>
              </div>

              {incomeFields.map((item, index) => (
                <BudgetInputRow
                  key={item.id}
                  labelField={register(`income.${index}.label`)}
                  valueField={register(`income.${index}.value`)}
                  value={item.value}
                  label={item.label}
                  isEditing={item.isEditing}
                  onToggleEdit={() => toggleIncomeEdit(index)}
                />
              ))}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-sm sm:text-base">
                <Button
                  onClick={handleAddIncome}
                  className="w-full sm:w-1/2 bg-primaryBrown hover:bg-primaryBrown/80 cursor-pointer py-6"
                >
                  + Add Income Source
                </Button>
                <Button
                  variant="outline"
                  className="w-full sm:w-1/2 bg-transparent hover:bg-primaryBrown/10 hover:text-primaryBrown cursor-pointer py-6 border border-primaryBrown border-dashed text-primaryBrown"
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
                  <h3 className="text-xs sm:text-base font-medium text-secondaryBlack">
                    Monthly Expenses
                  </h3>
                </div>
                <h3 className="text-xs sm:text-sm font-semibold text-primaryBrown underline cursor-pointer">
                  View All
                </h3>
              </div>

              {expenseFields.map((item, index) => (
                <BudgetInputRow
                  key={item.id}
                  labelField={register(`expenses.${index}.label`)}
                  valueField={register(`expenses.${index}.value`)}
                  value={item.value}
                  label={item.label}
                  isEditing={item.isEditing}
                  onToggleEdit={() => toggleExpenseEdit(index)}
                />
              ))}

              <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-sm sm:text-base">
                <Button
                  onClick={handleAddExpense}
                  className="w-full sm:w-1/2 bg-primaryBrown hover:bg-primaryBrown/80 cursor-pointer py-6"
                >
                  + Add New Expense
                </Button>
                <Button
                  variant="outline"
                  className="w-full sm:w-1/2 bg-transparent hover:bg-primaryBrown/10 hover:text-primaryBrown cursor-pointer py-6 border border-primaryBrown border-dashed text-primaryBrown"
                >
                  <FileInput className="size-6" /> Import From Bank
                </Button>
              </div>
            </div>

            {/* Form buttons */}
            <div className="flex justify-between space-x-4 mt-4">
              <Button
                type="button"
                onClick={handleReset}
                className="bg-transparent border border-primaryBrown text-primaryBrown cursor-pointer hover:bg-primaryBrown/10 hover:text-primaryBrown"
              >
                Reset All
              </Button>
              <Button
                type="submit"
                className="bg-primaryBrown text-white cursor-pointer hover:bg-primaryBrown/80"
              >
                Save Budget
              </Button>
            </div>
          </form>
        </div>

        {/* Right‑hand widgets */}
        <div className="col-span-1">
          <div className="flex flex-col   w-full gap-4">
            <div className="p-4 bg-white rounded-md col-span-1 h-[230px] mb-4 w-full ">
              <h2 className="text-base sm:text-xl font-semibold my-4 text-secondaryBlack">
                Budget Breakdown
              </h2>
              <BudgetDonutChart income={15000} expenses={9700} />
            </div>
            <div className="p-4 bg-white rounded-md col-span-1  w-full ">
              <h2 className="text-base sm:text-xl font-semibold my-4 text-secondaryBlack">
                Investment Capacity
              </h2>
              {analysisCardData.map((data, key) => (
                <AnalysisCard
                  key={key}
                  title={data.title}
                  value={data.value}
                  icon={data.icon}
                  recommendation={data.recommendation}
                  bgColor={data.bgColor}
                  textColor={data.textColor}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
      <Outlet />
    </div>
  );
};

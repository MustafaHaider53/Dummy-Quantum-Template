import { useForm, useFieldArray } from "react-hook-form";
import { BudgetCard } from "@/components/BudgetCard/BudgetCard";
import { BudgetInputRow } from "@/components/BudgetInputRow/BudgetInputRow";
import { ArrowUp, ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import BudgetDonutChart from "@/components/BudgetDonutChart/BudgetDonutChart";
import { AnalysisCard } from "@/components/AnalysisCard/AnalysisCard";

import {
  type BudgetField,
  defaultIncomeFields,
  defaultExpenseFields,
  budgetCardData,
  analysisCardData,
} from "../../../constants/BudgetingToolData/budgetData";


type FormValues = {
  /** NEW: track whether user is working with monthly or yearly numbers */
  period: "monthly" | "yearly";
  income: BudgetField[];
  expenses: BudgetField[];
};

export const BudgetingTool = () => {
  const { control, handleSubmit, reset, register, getValues, setValue, watch } =
    useForm<FormValues>({
      defaultValues: {
        period: "monthly", // default active tab
        income: defaultIncomeFields,
        expenses: defaultExpenseFields
      },
    });

  // Watch the selected period so we can style the buttons
  const period = watch("period");

  // income helpers
  const {
    fields: incomeFields,
    append: appendIncome,
    update: updateIncome,
  } = useFieldArray({ control, name: "income" });

  // expense helpers
  const {
    fields: expenseFields,
    append: appendExpense,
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

  const onSubmit = (data: FormValues) => {
    // merge numeric totals or send to backend here
    console.log("Form Submitted:", data);
  };

  const handleReset = () => reset(); // resets every field, including period

  /* ---------- UI ---------- */
  return (
    <div className="min-h-screen space-y-10">
      {/* Header */}
      <div className="text-secondaryBlack">
        <h1 className="text-xl font-semibold">Budgeting Tool</h1>
        <p className="text-xs text-black/70">
          Track your Income, Expenses, and Investment Capacity.
        </p>
      </div>

      {/* Top summary cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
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
            <h2 className="text-md font-semibold text-secondaryBlack my-4">
              Income & Expenses
            </h2>
            {/* Monthly / Yearly toggle */}
            <div className="flex items-center gap-2">
              <Button
                type="button"
                className={`cursor-pointer hover:bg-primaryBrown/70 text-xs w-1/2 ${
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
              <div className="flex items-center gap-1 mb-3">
                <ArrowUp className="size-4 text-primaryGreen" />
                <h3 className="text-xs">Income Sources</h3>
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

              <div
                className="border border-dashed border-gray-300 rounded-xl p-3 text-center text-[#A78E72] text-sm cursor-pointer hover:bg-[#f7f2ed]"
                onClick={() =>
                  appendIncome({
                    label: "New Income Source",
                    value: "",
                    isEditing: true,
                  })
                }
              >
                + Add Income Source
              </div>
            </div>

            <div className="border-b border-black/10 my-4" />

            {/* EXPENSE LIST */}
            <div className="my-3">
              <div className="flex items-center gap-1 mb-3">
                <ArrowDown className="size-4 text-secondaryRed" />
                <h3 className="text-xs">Monthly Expenses</h3>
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

              <div
                className="border border-dashed border-gray-300 rounded-xl p-3 text-center text-[#A78E72] text-sm cursor-pointer hover:bg-[#f7f2ed]"
                onClick={() =>
                  appendExpense({
                    label: "New Expense",
                    value: "",
                    isEditing: true,
                  })
                }
              >
                + Add Expense
              </div>
            </div>

            {/* Form buttons */}
            <div className="flex justify-between space-x-4 mt-4">
              <Button
                type="button"
                onClick={handleReset}
                className="bg-transparent border text-secondaryBlack cursor-pointer hover:bg-gray-400 hover:text-white"
              >
                Reset All
              </Button>
              <Button
                type="submit"
                className="bg-[#A78E72] text-white cursor-pointer hover:bg-primaryBrown/70"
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
              <h2 className="text-md font-semibold my-4 text-secondaryBlack">
                Budget Breakdown
              </h2>
              <BudgetDonutChart income={15000} expenses={9700} />
            </div>
            <div className="p-4 bg-white rounded-md col-span-1  w-full ">
              <h2 className="text-md font-semibold my-4 text-secondaryBlack">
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
    </div>
  );
};

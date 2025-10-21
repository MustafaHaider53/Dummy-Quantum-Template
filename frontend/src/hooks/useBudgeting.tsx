import {
  addIncomeService,
  addExpesneService,
  getbudgetSummaryService,
  getIncomeService,
  type addIncomePayload,
  type addExpensePayload,
  type updateIncomePayload,
  getExpenseServices,
  updateIncomeServices,
  type updateExpensePayload,
  updateExpenseService,
} from "@/services/budgetingServices";
import { AxiosError } from "axios";
import toast from "react-hot-toast";
import { budgetingStore } from "@/store/budgetingStore";
import { useState } from "react";

export const useBudgeting = () => {
  const {
    summary,
    addSummary_Store,
    incomes,
    addIncome_Store,
    addExpense_store,
    expenses,
  } = budgetingStore();
  const [frequency, setFrequency] = useState<"Monthly" | "Yearly">("Monthly");

  const addIncome = async (data: addIncomePayload) => {
    try {
      const response = await addIncomeService(data);
      if (response) {
        addIncome_Store(response.income);
        getbudgetSummary(frequency);
      }
    } catch (error: unknown) {
      console.error(error);
      if (error instanceof AxiosError) {
        toast.error(error?.response?.data?.message);
      }
    }
  };

  const getbudgetSummary = async (frequency: string) => {
    try {
      const response = await getbudgetSummaryService(frequency);
      if (response) {
        const data = {
          total_income: response.total_income,
          total_expense: response.total_expense,
          surplus: response.surplus,
          available_investable: response.available_investable,
        };
        addSummary_Store(data);
      }
    } catch (error: unknown) {
      console.error(error);
      if (error instanceof AxiosError) {
        toast.error(error?.response?.data?.message);
      }
    }
  };
  const getIncomes = async (frequency: string) => {
    try {
      const response = await getIncomeService(frequency);
      if (response) {
        response.incomes.forEach((income: addIncomePayload) =>
          addIncome_Store(income)
        );
      }
    } catch (error: unknown) {
      console.error(error);
      if (error instanceof AxiosError) {
        toast.error(error?.response?.data?.message);
      }
    }
  };

  const addExpense = async (data: addExpensePayload) => {
    try {
      console.log("Adding expense:", data);
      const response = await addExpesneService(data);
      if (response) {
        addExpense_store(response.expense);
        getbudgetSummary(frequency);
      }
    } catch (error: unknown) {
      console.error("Add expense error:", error);
      if (error instanceof AxiosError) {
        toast.error(error?.response?.data?.message || "Failed to add expense");
      }
    }
  };

  const getExpenses = async (frequency: string) => {
    try {
      const response = await getExpenseServices(frequency);
      if (response) {
        response.expenses.forEach((expense: addExpensePayload) =>
          addExpense_store(expense)
        );
      }
    } catch (error: unknown) {
      console.error(error);
      if (error instanceof AxiosError) {
        toast.error(error?.response?.data?.message);
      }
    }
  };
  const updateIncome = async (payload: updateIncomePayload) => {
    try {
      const response = await updateIncomeServices(payload);
      if (response) {
        console.log(response);
      }
    } catch (error: unknown) {
      console.error(error);
      if (error instanceof AxiosError) {
        toast.error(error?.response?.data?.message);
      }
    }
  };
  const updateExpense = async (payload: updateExpensePayload) => {
    try {
      const response = await updateExpenseService(payload);
      if (response) {
        console.log(response);
      }
    } catch (error: unknown) {
      if (error instanceof AxiosError) {
        toast.error(error?.response?.data?.message);
      }
    }
  };

  return {
    incomes,
    expenses,
    summary,
    frequency,
    addIncome,
    addExpense,
    setFrequency,
    updateIncome,
    updateExpense,
    getIncomes,
    getbudgetSummary,
    getExpenses,
  };
};

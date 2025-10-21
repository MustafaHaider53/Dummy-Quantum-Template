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
  deleteIncomeService,
  deleteExpenseService,
  integrateBankService,
} from "@/services/budgetingServices";
import { AxiosError } from "axios";
import toast from "react-hot-toast";
import { budgetingStore } from "@/store/budgetingStore";
import { useEffect, useState } from "react";

export const useBudgeting = () => {
  const {
    summary,
    addSummary_Store,
    incomes,
    addIncome_Store,
    addExpense_store,
    expenses,
    updateIncome_Store,
    updateExpense_Store,
    setIncomes_Store,
    removeIncome_Store,
    setExpenses_Store,
    removeExpense_Store,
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
      toast.dismiss();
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
          analysis: response.analysis,
          view_mode: response.view_mode,
          is_household: response.is_household,
        };
        addSummary_Store(data);
      }
    } catch (error: unknown) {
      console.error(error);
      toast.dismiss();
      if (error instanceof AxiosError) {
        toast.error(error?.response?.data?.message);
      }
    }
  };
  const getIncomes = async (frequency: string) => {
    try {
      const response = await getIncomeService(frequency);
      if (response) {
        setIncomes_Store(response.incomes);
      }
    } catch (error: unknown) {
      console.error(error);
      toast.dismiss();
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
      toast.dismiss();
      if (error instanceof AxiosError) {
        toast.error(error?.response?.data?.message || "Failed to add expense");
      }
    }
  };

  const getExpenses = async (frequency: string) => {
    try {
      const response = await getExpenseServices(frequency);
      if (response) {
        setExpenses_Store(response.expenses);
      }
    } catch (error: unknown) {
      console.error(error);
      toast.dismiss();
      if (error instanceof AxiosError) {
        toast.error(error?.response?.data?.message);
      }
    }
  };
  const updateIncome = async (payload: updateIncomePayload) => {
    try {
      const response = await updateIncomeServices(payload);
      if (response) {
        updateIncome_Store(response.id, response);
        getbudgetSummary(frequency);
        toast.dismiss();
        toast.success("Updated successfully");
      }
    } catch (error: unknown) {
      console.error(error);
      toast.dismiss();
      if (error instanceof AxiosError) {
        toast.error(error?.response?.data?.message);
      }
    }
  };
  const updateExpense = async (payload: updateExpensePayload) => {
    try {
      const response = await updateExpenseService(payload);
      if (response) {
        updateExpense_Store(response.id, response);
        getbudgetSummary(frequency);
        toast.dismiss();
        toast.success("Updated successfully");
      }
    } catch (error: unknown) {
      toast.dismiss();
      if (error instanceof AxiosError) {
        toast.error(error?.response?.data?.message);
      }
    }
  };

  const deleteIncome = async (id: string) => {
    try {
      const response = await deleteIncomeService(id);
      if (response) {
        removeIncome_Store(id);
        await getIncomes(frequency);
        getbudgetSummary(frequency);
        toast.dismiss();
        toast.success(response?.message || "Deleted successfully");
        console.log(response);
      }
    } catch (error: unknown) {
      toast.dismiss();
      if (error instanceof AxiosError) {
        toast.error(error?.response?.data?.message);
      }
    }
  };

  const deleteExpense = async (id: string) => {
    try {
      const response = await deleteExpenseService(id);
      if (response) {
        removeExpense_Store(id);
        await getExpenses(frequency);
        getbudgetSummary(frequency);
        toast.dismiss();

        toast.success(response?.message || "Deleted successfully");
        console.log(response);
      }
    } catch (error: unknown) {
      toast.dismiss();
      if (error instanceof AxiosError) {
        toast.error(error?.response?.data?.message);
      }
    }
  };
  const integrateBank = async () => {
    try {
      const response = await integrateBankService();
      if (response) {
        window.open(response.auth_link);
      }
    } catch (error: unknown) {
      console.error(error);
      if (error instanceof AxiosError) {
        console.log(error.response?.data.message);
      }
    }
  };
  useEffect(() => {
    getbudgetSummary(frequency);
    getIncomes(frequency);
    getExpenses(frequency);
  }, [frequency]);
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
    deleteIncome,
    deleteExpense,
    integrateBank,
  };
};

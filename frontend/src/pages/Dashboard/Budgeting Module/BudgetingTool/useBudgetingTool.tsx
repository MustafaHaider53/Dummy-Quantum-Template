import { useTheme } from "@/components/ThemeProvider/ThemeProvider";
import { useBudgeting } from "@/hooks/useBudgeting";
import { useEffect, useState } from "react";

export const useBudgetingTool = () => {
  const { theme } = useTheme();
  const {
    incomes,
    expenses,
    summary,
    frequency,
    setFrequency,
    getExpenses,
    getbudgetSummary,
    getIncomes,
    deleteIncome,
    deleteExpense,
    integrateBank,
  } = useBudgeting();
  const [viewAll, setViewAll] = useState({
    income: 3,
    expense: 3,
  });

  const handleViewAll = (type: "income" | "expense", total: number) => {
    setViewAll((prev) => ({
      ...prev,
      [type]: prev[type] === 3 ? total : 3,
    }));
  };

  // Separate state for income and expense modals
  const [incomeModal, setIncomeModal] = useState({
    isOpen: false,
    id: undefined as string | undefined,
  });

  const [expenseModal, setExpenseModal] = useState({
    isOpen: false,
    id: undefined as string | undefined,
  });

  const handleAddIncome = () => {
    setIncomeModal({ isOpen: true, id: undefined });
  };

  const handleEditIncome = (incomeId: string) => {
    setIncomeModal({ isOpen: true, id: incomeId });
  };

  const handleCloseIncomeModal = () => {
    setIncomeModal({ isOpen: false, id: undefined });
  };

  const handleAddExpense = () => {
    setExpenseModal({ isOpen: true, id: undefined });
  };

  const handleEditExpense = (expenseId: string) => {
    setExpenseModal({ isOpen: true, id: expenseId });
  };

  const handleCloseExpenseModal = () => {
    setExpenseModal({ isOpen: false, id: undefined });
  };
  const handleDeleteIncome = (id: string) => {
    deleteIncome(id);
  };
  const handleDeleteExpense = (id: string) => {
    deleteExpense(id);
  };
  const handleBankImport = () => {
    integrateBank();
  };
  useEffect(() => {
    const currentPath = location.pathname;
    const isBudgetingPage = currentPath === "/dashboard/budgeting-tool";
    if (isBudgetingPage) {
      getIncomes(frequency);
      getExpenses(frequency);
      getbudgetSummary(frequency);
    }
  }, [frequency]);

  return {
    handleCloseExpenseModal,
    handleEditExpense,
    handleAddExpense,
    handleCloseIncomeModal,
    handleEditIncome,
    handleAddIncome,
    handleViewAll,
    viewAll,
    incomes,
    expenses,
    summary,
    frequency,
    setFrequency,
    getExpenses,
    getbudgetSummary,
    getIncomes,
    incomeModal,
    expenseModal,
    handleDeleteIncome,
    handleDeleteExpense,
    handleBankImport,
    theme,
  };
};

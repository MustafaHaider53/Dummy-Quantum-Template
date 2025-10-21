import {create} from "zustand"
import {type addExpensePayload, type addIncomePayload, type getbudgetSummaryResponse} from "@/services/budgetingServices"
interface budgetingStoreType {
    summary?:getbudgetSummaryResponse;
    incomes?:addIncomePayload[];
    expenses?:addExpensePayload[];
    addSummary_Store:(summary:getbudgetSummaryResponse)=>void
    addIncome_Store:(income:addIncomePayload)=>void;
     
    updateIncome_Store:(id?:string, updatedIncome?:addIncomePayload)=>void;
    removeIncome_Store:(id:string)=>void;
    addExpense_store:(expense:addExpensePayload)=>void;
     

    updateExpense_Store:(id?:string, updatedExpense?:addExpensePayload)=>void;
    setIncomes_Store:(incomes:addIncomePayload[])=>void;
    setExpenses_Store:(expenses:addExpensePayload[])=>void;
    removeExpense_Store:(id:string)=>void
}
export const budgetingStore = create<budgetingStoreType>((set) => ({
    summary:undefined,
    incomes: undefined,
    expenses:undefined,
    addSummary_Store:(summary)=>set(()=>({summary})),
    addIncome_Store: (income) =>
    set((state) => ({ incomes: [...(state.incomes ?? []), income] })),   
    updateIncome_Store: (id, updatedIncome) =>
    set((state) => ({
      incomes: (state.incomes ?? []).map((income) =>
        income.id === id
          ? {
              ...income,
              ...updatedIncome,
              id: income.id,
            }
          : income
      ),
    })),
    removeIncome_Store: (id) =>
    set((state) => ({
      incomes: (state.incomes ?? []).filter((income) => income.id !== id),
    })),
    addExpense_store: (expense) =>
    set((state) => ({ expenses: [...(state.expenses ?? []), expense] })),  
    updateExpense_Store: (id, updatedExpense) =>
    set((state) => ({
      expenses: (state.expenses ?? []).map((expense) =>
        expense.id === id
          ? {
              ...expense,
              ...updatedExpense,
              id: expense.id,
            }
          : expense
      ),
    })),
    setIncomes_Store: (incomes) => set(() => ({ incomes })),
    setExpenses_Store: (expenses) => set(() => ({ expenses })),
     removeExpense_Store: (id) =>
    set((state) => ({
      expenses: (state.expenses ?? []).filter((expense) => expense.id !== id),
    })),
}));

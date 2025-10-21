import {create} from "zustand"
import {type addExpensePayload, type addIncomePayload, type getbudgetSummaryResponse} from "@/services/budgetingServices"
interface budgetingStoreType {
    summary?:getbudgetSummaryResponse;
    incomes:addIncomePayload[];
    expenses:addExpensePayload[];
    addSummary_Store:(summary:getbudgetSummaryResponse)=>void
    addIncome_Store:(income:addIncomePayload)=>void;
    UpdateIncome:()=>void;
    removeIncome:()=>void;
    addExpense_store:(expense:addExpensePayload)=>void;

}
export const budgetingStore = create<budgetingStoreType>((set) => ({
    summary:undefined,
    incomes: [],
    expenses:[],
    addSummary_Store:(summary)=>set(()=>({summary})),
    addIncome_Store: (income) => set((state) => ({ incomes: [...state.incomes, income] })),
    UpdateIncome: () => {},
    removeIncome: () => {},
    addExpense_store:(expesnse)=>set((state)=>({expenses:[...state.expenses,expesnse]}))
}));

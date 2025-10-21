import {z} from "zod";
export const addIncomeSource= z.object({
    incomeName:z.string().trim().min(2,"Icome Name is required.").max(20,"Income Name must be at most 20 characters."),
    incomeAmount:z.number().min(1,"Icome Amount Must be greater than zero."),
    incomeCategory:z.string().trim().min(2,"Income category is required."),
    incomeFrequency:z.string().trim().min(2,"Income frequency is required.")
})

export const addNewExpense= z.object({
    expenseName:z.string().trim().min(2,"Icome Name is required.").max(20,"Income Name must be at most 20 characters."),
    expenseAmount:z.number().min(1,"Icome Amount Must be greater than zero."),
    expenseCategory:z.string().trim().min(2,"Income category is required."),
    merchantName:z.string().trim().min(2,"Merchant name is required"),
    expenseFrequency:z.string().trim().min(2,"Income frequency is required.")
})

export type addIncomeSourceData =z.infer<typeof addIncomeSource>
export type addNewExpenseData =z.infer<typeof addNewExpense>
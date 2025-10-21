import {z} from "zod";
export const addIncomeSource= z.object({
    name:z.string().trim().min(2,"Income Name is required.").max(20,"Income Name must be at most 20 characters."),
    amount:z.number().min(1,"Income Amount Must be greater than zero."),
    property:z.string().trim().min(2,"Property is required."),
    category:z.string().trim().min(2,"Income category is required."),
    frequency:z.enum(["Monthly", "Yearly"], {
        errorMap: () => ({ message: "Frequency must be either Monthly or Yearly" })
    }),
    is_recurring:z.boolean().refine(val =>val===true,{message:"You must mark recurring true."})
})

export const addNewExpense= z.object({
    name:z.string().trim().min(2,"Expense Name is required.").max(20,"Expense Name must be at most 20 characters."),
    amount:z.number().min(1,"Expense Amount Must be greater than zero."),
    category:z.string().trim().min(2,"Expense category is required."),
    property:z.string().trim().min(2,"Property is required."),
    frequency:z.enum(["Monthly", "Yearly"], {
        errorMap: () => ({ message: "Frequency must be either Monthly or Yearly" })
    }),
    is_recurring:z.boolean(),
    is_debt_payment:z.boolean()
})

export type addIncomeSourceData =z.infer<typeof addIncomeSource>
export type addNewExpenseData =z.infer<typeof addNewExpense>
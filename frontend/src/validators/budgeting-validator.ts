import {z} from "zod";
export const addIncomeSource= z.object({
    name:z.string().trim().min(2,"Income Name is required.").max(20,"Income Name must be at most 20 characters.").regex(/^[A-Za-z\s]+$/, "Income Name must contain only letters."),
    amount:z.coerce.number().min(1,"Income Amount Must be greater than zero.").max(1_000_000_000_000, "Income Amount exceeds the maximum allowed limit."),
    property:z.string().trim().min(2,"Property is required."),
    category:z.string().trim().min(2,"Income category is required."),
    frequency:z.enum(["Monthly", "Yearly"], {
        errorMap: () => ({ message: "Frequency must be either Monthly or Yearly" })
    }),
    is_recurring:z.boolean()
})

export const addNewExpense= z.object({
    name:z.string().trim().min(2,"Expense Name is required.").max(20,"Expense Name must be at most 20 characters.").regex(/^[A-Za-z\s]+$/, "Income Name must contain only letters."),
    amount:z.coerce.number().min(1,"Expense Amount Must be greater than zero.").max(1_000_000_000_000, "Income Amount exceeds the maximum allowed limit."),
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
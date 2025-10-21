import "./AddNewExpense.css";
import { InputField } from "@/components/InputField/InputField";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectItem,
  SelectValue,
  SelectContent,
  SelectTrigger,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { useBudgeting } from "@/hooks/useBudgeting";
import {
  addNewExpense,
  type addNewExpenseData,
} from "@/validators/budgeting-validator";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";

interface props {
  id?: string;
  toggleButton?: () => void;
}
export const AddNewExpense = ({ id, toggleButton }: props) => {
  const expenseCategory = [
    "Housing",
    "Childcare",
    "Personal care",
    "Education",
    "Groceries",
    "Insurances",
    "Medical",
    "Entertainment",
    "Utilities",
    "Communications",
    "Transport",
    "Miscellaneous",
  ];

  const isEditing = !!id;
  const { addExpense, expenses, updateExpense } = useBudgeting();
  const {
    handleSubmit,
    register,
    formState: { errors, isSubmitting },
    control,
    reset,
  } = useForm<addNewExpenseData>({
    resolver: zodResolver(addNewExpense),
    defaultValues: {
      name: "",
      amount: undefined,
      category: "",
      is_recurring: true,
      is_debt_payment: true,
      property: "none",
      frequency: "Monthly",
    },
  });
  const handleOnCancel = () => {
    reset();
    toggleButton?.();
  };
  const onSubmit = (data: addNewExpenseData) => {
    const payload = {
      ...data,
      property: null,
    };
    if (!isEditing) {
      addExpense(payload);
      reset();
      toggleButton?.();
    } else {
      const updatedData = {
        id: id,
        data: { ...payload },
      };
      updateExpense(updatedData);
      reset();
      toggleButton?.();
    }
  };
  useEffect(() => {
    if (isEditing) {
      const matchedExpense = expenses.find((expense) => expense.id === id);
      if (matchedExpense) {
        reset({
          name: matchedExpense.name,
          amount: matchedExpense.amount,
          category: matchedExpense.category,
          property: matchedExpense.property || "none",
          frequency:
            matchedExpense.frequency === "Monthly" ? "Monthly" : "Yearly",
          is_recurring: matchedExpense.is_recurring,
          is_debt_payment: matchedExpense.is_debt_payment,
        });
      }
    }
  }, [isEditing, expenses, id, reset]);
  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="flex flex-col  sm:space-y-1 w-full">
        <InputField
          label="Expense Name"
          placeholder="Enter expense name"
          {...register("name")}
        />
        {errors.name && (
          <p className="text-red-500 text-xs w-full mt-[-12px] mb-2">
            {errors.name.message}
          </p>
        )}
        <InputField
          type="number"
          className="no-spinner  text-secondaryBlack dark:text-white rounded-lg dark:bg-transparent dark:placeholder:text-white"
          label="Expense Amount"
          placeholder="Enter amount($)"
          {...register("amount", {
            valueAsNumber: true,
          })}
        />
        {errors.amount && (
          <p className="text-red-500 text-xs w-full mt-[-12px] mb-2">
            {errors.amount.message}
          </p>
        )}

        <div>
          <label className="text-xs sm:text-base  text-label dark:text-white ">
            Expense Category
          </label>
          <Controller
            control={control}
            name="category"
            render={({ field }) => (
              <Select
                onValueChange={field.onChange}
                value={field.value}
                defaultValue={field.value}
              >
                <SelectTrigger className="w-full my-1 py-4 sm:py-6 cursor-pointer rounded-lg text-sm sm:text-base dark:bg-lightBlack dark:hover:bg-upperBlack dark:text-white">
                  <SelectValue placeholder="Please select category" />
                </SelectTrigger>
                <SelectContent className="dark:bg-lightBlack">
                  {expenseCategory.map((item, index) => (
                    <SelectItem
                      key={index}
                      className="cursor-pointer text-sm sm:text-base dark:text-white dark:hover:bg-upperBlack dark:focus:bg-upperBlack"
                      value={item.toLowerCase()}
                    >
                      {item}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
          {errors.category && (
            <p className="text-red-500 text-xs mt-1">
              {errors.category.message}
            </p>
          )}
        </div>
        <div className="my-2">
          <InputField
            disabled
            label="Property"
            placeholder="Enter property"
            {...register("property")}
          />
          {errors.property && (
            <p className="text-red-500 text-xs w-full mt-[-12px] mb-2">
              {errors.property.message}
            </p>
          )}
        </div>
        <div>
          <label className="text-xs sm:text-base text-label  dark:text-white">
            Expense Frequency
          </label>
          <Controller
            control={control}
            name="frequency"
            rules={{ required: "Please select" }}
            render={({ field }) => (
              <Select
                onValueChange={field.onChange}
                value={field.value}
                defaultValue={field.value}
              >
                <SelectTrigger className="w-full my-1 py-4 sm:py-6 cursor-pointer rounded-lg text-sm sm:text-base dark:bg-lightBlack dark:hover:bg-upperBlack dark:text-white">
                  <SelectValue placeholder="Monthly" />
                </SelectTrigger>
                <SelectContent className="dark:bg-lightBlack">
                  {["Monthly", "Yearly"].map((item, index) => (
                    <SelectItem
                      key={index}
                      className="cursor-pointer text-sm sm:text-base dark:text-white dark:hover:bg-upperBlack dark:focus:bg-upperBlack"
                      value={item}
                    >
                      {item}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
          {errors.frequency && (
            <p className="text-red-500 text-xs mt-1">
              {errors.frequency.message}
            </p>
          )}
        </div>

        <div className="flex justify-between gap-1 w-full mt-2">
          <Label
            htmlFor="debt-payment-track"
            className="text-xs sm:text-sm font-normal text-dimSecondaryBlack dark:text-white"
          >
            Mark as debt payment to track what you owe.
          </Label>
          <Controller
            control={control}
            name="is_debt_payment"
            render={({ field: { onChange, value } }) => (
              <Switch
                className="cursor-pointer"
                id="debt-payment-track"
                checked={value}
                onCheckedChange={onChange}
              />
            )}
          />
        </div>
        {errors.is_recurring && (
          <p className="text-red-500 text-xs mt-1">
            {errors.is_recurring.message}
          </p>
        )}
        <div className="flex justify-between gap-1 w-full mt-2">
          <Label
            htmlFor="recurring"
            className="text-xs sm:text-sm font-normal text-dimSecondaryBlack dark:text-white"
          >
            Is this expense essential to your monthly needs?
          </Label>
          <Controller
            control={control}
            name="is_recurring"
            render={({ field: { onChange, value } }) => (
              <Switch
                className="cursor-pointer"
                id="recurring"
                checked={value}
                onCheckedChange={onChange}
              />
            )}
          />
        </div>
        {errors.is_recurring && (
          <p className="text-red-500 text-xs mt-1">
            {errors.is_recurring.message}
          </p>
        )}
      </div>

      <div className="flex flex-col md:flex-row gap-2 w-full mt-6">
        <Button
          type="button"
          onClick={handleOnCancel}
          variant="outline"
          disabled={isSubmitting}
          className="w-full md:w-1/2 text-sm sm:text-base border-primaryBrown text-primaryBrown hover:bg-primaryBrown/10 py-4 sm:py-6 rounded-xl cursor-pointer hover:text-primaryBrown dark:text-white"
        >
          Cancel
        </Button>
        <Button
          type="submit"
          disabled={isSubmitting}
          className="w-full md:w-1/2 text-sm sm:text-base bg-primaryBrown hover:bg-primaryBrown/80 py-4 sm:py-6 rounded-xl cursor-pointer text-white"
        >
          {isEditing ? "Update Expense" : "Add New Expense"}
        </Button>
      </div>
    </form>
  );
};

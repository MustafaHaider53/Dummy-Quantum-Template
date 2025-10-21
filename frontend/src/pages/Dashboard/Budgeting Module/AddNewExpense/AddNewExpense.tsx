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
import {
  addNewExpense,
  type addNewExpenseData,
} from "@/validators/budgeting-validator";
import { zodResolver } from "@hookform/resolvers/zod";

import { CircleX } from "lucide-react";
import { Controller, useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

export const AddNewExpense = () => {
  const navigate = useNavigate();
  const {
    handleSubmit,
    register,
    formState: { errors, isSubmitting },
    control,
  } = useForm<addNewExpenseData>({
    resolver: zodResolver(addNewExpense),
    defaultValues: {
      expenseName: "",
      expenseAmount: 0,
      expenseCategory: "",
      merchantName: "",
      expenseFrequency: "",
    },
  });
  const handleOnCancel = () => {
    navigate(-1);
  };
  const onSubmit = () => {};
  return (
    <div className="fixed inset-0 z-50 bg-black/30 backdrop-blur-sm flex justify-center items-start overflow-y-auto py-4">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="sm:space-y-1 w-[360px] md:w-[390px] lg:w-[490px] shadow-lg py-8 px-4 sm:px-8 bg-white rounded-lg flex flex-col items-center relative my-auto"
      >
        <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-center font-semibold text-secondaryBlack mb-2">
          Add New Expense
        </h2>
        <p className="text-center text-xs sm:text-sm text-dimSecondaryBlack mb-3 sm:mb-7">
          Add to stay on track with your monthly budget.
        </p>
        <CircleX
          onClick={handleOnCancel}
          className="absolute right-3 top-3 text-primaryBrown w-6 h-6 sm:w-8 sm:h-8 cursor-pointer hover:text-primaryBrown/70 "
        />

        <div className="flex flex-col space-y-0.5 sm:space-y-2 w-full">
          <InputField
            label="Expense Name"
            placeholder="Enter expense name"
            {...register("expenseName")}
          />
          {errors.expenseName && (
            <p className="text-red-500 text-xs w-full mt-[-12px] mb-2">
              {errors.expenseName.message}
            </p>
          )}
          <InputField
            label="Expense Amount"
            placeholder="Enter amount($)"
            {...register("expenseAmount")}
          />
          {errors.expenseAmount && (
            <p className="text-red-500 text-xs w-full mt-[-12px] mb-2">
              {errors.expenseAmount.message}
            </p>
          )}

          <div>
            <label className="text-xs sm:text-base  text-label ">
              Expense Category
            </label>
            <Controller
              control={control}
              name="expenseCategory"
              rules={{ required: "Please select" }}
              render={({ field }) => (
                <Select onValueChange={field.onChange} value={field.value}>
                  <SelectTrigger className="w-full my-1 py-4 sm:py-6 cursor-pointer rounded-lg text-sm sm:text-base">
                    <SelectValue placeholder="Select Scenario 1" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem
                      className="cursor-pointer text-sm:text-base"
                      value="scenarioA"
                    >
                      Scenario A
                    </SelectItem>
                    <SelectItem
                      className="cursor-pointer text-sm:text-base"
                      value="scenarioB"
                    >
                      Scenario B
                    </SelectItem>
                    <SelectItem
                      className="cursor-pointer text-sm:text-base"
                      value="scenarioC"
                    >
                      Scenario C
                    </SelectItem>
                  </SelectContent>
                </Select>
              )}
            />
            {errors.expenseCategory && (
              <p className="text-red-500 text-xs mt-1">
                {errors.expenseCategory.message}
              </p>
            )}
          </div>
          <div className="my-2">
            <InputField
              label="Merchant Name"
              placeholder="Enter name"
              {...register("merchantName")}
            />
            {errors.merchantName && (
              <p className="text-red-500 text-xs w-full mt-[-12px] mb-2">
                {errors.merchantName.message}
              </p>
            )}
          </div>
          <div>
            <label className="text-xs sm:text-base text-label">
              Expense Frequency
            </label>
            <Controller
              control={control}
              name="expenseFrequency"
              rules={{ required: "Please select" }}
              render={({ field }) => (
                <Select onValueChange={field.onChange} value={field.value}>
                  <SelectTrigger className="w-full my-1 py-4 sm:py-6 cursor-pointer rounded-lg text-sm sm:text-base">
                    <SelectValue placeholder="Select Scenario 2" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem
                      className="cursor-pointer text-sm:text-base"
                      value="scenarioA"
                    >
                      Scenario A
                    </SelectItem>
                    <SelectItem
                      className="cursor-pointer text-sm:text-base"
                      value="scenarioB"
                    >
                      Scenario B
                    </SelectItem>
                    <SelectItem
                      className="cursor-pointer text-sm:text-base"
                      value="scenarioC"
                    >
                      Scenario C
                    </SelectItem>
                  </SelectContent>
                </Select>
              )}
            />
            {errors.expenseFrequency && (
              <p className="text-red-500 text-xs mt-1">
                {errors.expenseFrequency.message}
              </p>
            )}
          </div>

          <div className="flex justify-between gap-1 w-full">
            <Label
              htmlFor="debt-payment-track"
              className="text-xs sm:text-sm font-normal text-dimSecondaryBlack"
            >
              Mark as debt payment to track what you owe.
            </Label>
            <Switch className="cursor-pointer" id="debt-payment-track" />
          </div>
          <div className="flex justify-between gap-1 w-full">
            <Label
              htmlFor="expense-essential"
              className="text-xs sm:text-sm font-normal text-dimSecondaryBlack"
            >
              Is this expense essential to your monthly needs?
            </Label>
            <Switch className="cursor-pointer" id="expense-essential" />
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-2 w-full mt-6">
          <Button
            type="button"
            onClick={handleOnCancel}
            variant="outline"
            disabled={isSubmitting}
            className="w-full sm:w-1/2 text-sm sm:text-base border-primaryBrown text-primaryBrown hover:bg-primaryBrown/10 py-4 sm:py-6 rounded-xl cursor-pointer hover:text-primaryBrown"
          >
            Cancel
          </Button>
          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full sm:w-1/2 text-sm sm:text-base bg-primaryBrown hover:bg-primaryBrown/80 py-4 sm:py-6 rounded-xl cursor-pointer text-white"
          >
            Continue
          </Button>
        </div>
      </form>
    </div>
  );
};

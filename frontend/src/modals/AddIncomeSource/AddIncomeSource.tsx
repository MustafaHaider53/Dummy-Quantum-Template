import "./AddIncomeSource.css";
import { InputField } from "@/components/InputField/InputField";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useForm, Controller } from "react-hook-form";
import {
  addIncomeSource,
  type addIncomeSourceData,
} from "@/validators/budgeting-validator";
import { zodResolver } from "@hookform/resolvers/zod";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { useBudgeting } from "@/hooks/useBudgeting";
import { useEffect } from "react";

interface props {
  id?: string;
  toggleButton?: () => void;
}
export const AddIncomeSource = ({ id, toggleButton }: props) => {
  const isEditMode = !!id;
  const { addIncome, updateIncome, incomes } = useBudgeting();

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
    register,
    reset,
  } = useForm<addIncomeSourceData>({
    resolver: zodResolver(addIncomeSource),
    mode: "onBlur",
    defaultValues: {
      name: "",
      amount: undefined,
      property: "none",
      category: "",
      is_recurring: true,
      frequency: "Monthly",
    },
  });

  useEffect(() => {
    if (isEditMode) {
      const matchedIncome = incomes.find((income) => income.id === id);
      if (matchedIncome) {
        reset({
          name: matchedIncome.name,
          amount: matchedIncome.amount,
          property: matchedIncome.property || "none",
          category: matchedIncome.category?.toLowerCase() || "",
          is_recurring: matchedIncome.is_recurring,
          frequency:
            matchedIncome.frequency === "Monthly" ||
            matchedIncome.frequency === "Yearly"
              ? matchedIncome.frequency
              : undefined,
        });
      }
    }
  }, [isEditMode, incomes, id, reset]);
  const category = ["Salary", "Wages", "Commissions", "Bonuses"];
  const onSubmit = (data: addIncomeSourceData) => {
    const payload = {
      ...data,
      property: null,
    };
    if (!isEditMode) {
      addIncome(payload);
      reset();
      toggleButton?.();
    } else {
      const updatedData = {
        id: id,
        data: { ...payload },
      };
      updateIncome(updatedData);
      
      reset();
      toggleButton?.();
    }
  };
  const handleOnCancel = () => {
    reset();
    toggleButton?.();
  };
  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="flex flex-col sm:space-y-1 w-full">
        <InputField
          label="Income Name"
          placeholder="Enter income name"
          {...register("name")}
        />
        {errors.name && (
          <p className="text-red-500 text-xs w-full mt-[-12px] mb-2">
            {errors.name.message}
          </p>
        )}
        <InputField
          type="number"
          label="Income Amount"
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
        <InputField
          label="Property"
          disabled
          placeholder="Enter Property"
          {...register("property")}
        />
        {errors.property && (
          <p className="text-red-500 text-xs w-full mt-[-12px] mb-2">
            {errors.property.message}
          </p>
        )}

        <div>
          <label className="text-xs sm:text-base  text-label dark:text-white">
            Income Category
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
                <SelectTrigger className="w-full my-1 py-3 sm:py-6 cursor-pointer rounded-lg text-sm sm:text-base dark:bg-lightBlack dark:hover:bg-upperBlack  dark:text-white">
                  <SelectValue placeholder="Select Category" />
                </SelectTrigger>
                <SelectContent className="dark:bg-lightBlack">
                  {category.map((item, index) => (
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

        <div>
          <label className="text-xs sm:text-base  text-label dark:text-white">
            Income Frequency
          </label>
          <Controller
            control={control}
            name="frequency"
            render={({ field }) => (
              <Select
                onValueChange={field.onChange}
                value={field.value}
                defaultValue={field.value}
              >
                <SelectTrigger className="w-full my-1 py-3 sm:py-6 text-sm sm:text-base cursor-pointer rounded-lg dark:bg-lightBlack dark:hover:bg-upperBlack dark:text-white">
                  <SelectValue placeholder="Monthly" />
                </SelectTrigger>
                <SelectContent className="dark:bg-lightBlack">
                  {["Monthly", "Yearly"].map((item, index) => (
                    <SelectItem
                      key={index}
                      className="cursor-pointer text-sm sm:text-base dark:text-white dark:focus:bg-upperBlack dark:hover:bg-upperBlack"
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
            htmlFor="recurring"
            className="text-xs sm:text-sm font-normal text-dimSecondaryBlack dark:text-white"
          >
            Mark as recurring to auto-track this income regularly.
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
          className="w-full md:w-1/2 text-sm sm:text-base border-primaryBrown text-primaryBrown hover:bg-primaryBrown/10 py-4 sm:py-6 rounded-xl cursor-pointer hover:text-primaryBrown dark:text-white dark:bg-transparent"
        >
          Cancel
        </Button>

        <Button
          type="submit"
          disabled={isSubmitting}
          className="w-full md:w-1/2 text-sm sm:text-base bg-primaryBrown hover:bg-primaryBrown/80 py-4 sm:py-6 rounded-xl cursor-pointer text-white "
        >
          {isEditMode ? "Update Income" : "Add Income Source"}
        </Button>
      </div>
    </form>
  );
};

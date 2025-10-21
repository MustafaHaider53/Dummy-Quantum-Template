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
import { CircleX } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
export const AddIncomeSource = () => {
  const navigate = useNavigate();
  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
    register,
  } = useForm<addIncomeSourceData>({
    resolver: zodResolver(addIncomeSource),
    defaultValues: {
      incomeName: "",
      incomeAmount: 0,
      incomeCategory: "",
      incomeFrequency: "",
    },
  });
  const onSubmit = () => {};
  const handleOnCancel = () => {
    navigate(-1);
  };
  return (
    <div className="fixed inset-0 z-50 bg-black/30 backdrop-blur-sm flex justify-center items-center">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="sm:space-y-2 w-[360px] md:w-[390px] lg:w-[490px] shadow-lg py-12 px-4 sm:px-8 bg-white rounded-lg flex flex-col items-center relative"
      >
        <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-center font-semibold text-secondaryBlack mb-2">
          Add New Income Source
        </h2>
        <p className="text-center text-xs sm:text-sm text-dimSecondaryBlack mb-3 sm:mb-7">
          Track every earning—add your new income source effortlessly.
        </p>
        <CircleX
          onClick={handleOnCancel}
          className="absolute right-3 top-3 text-primaryBrown w-6 h-6 sm:w-8 sm:h-8 cursor-pointer hover:text-primaryBrown/70 "
        />

        <div className="flex flex-col space-y-2 w-full">
          <InputField
            label="Income Name"
            placeholder="Enter income name"
            {...register("incomeName")}
          />
          {errors.incomeName && (
            <p className="text-red-500 text-xs w-full mt-[-12px] mb-2">
              {errors.incomeName.message}
            </p>
          )}
          <InputField
            label="Income Amount"
            placeholder="Enter amount($)"
            {...register("incomeAmount")}
          />
          {errors.incomeAmount && (
            <p className="text-red-500 text-xs w-full mt-[-12px] mb-2">
              {errors.incomeAmount.message}
            </p>
          )}

          <div>
            <label className="text-xs sm:text-base  text-label">
              Income Category
            </label>
            <Controller
              control={control}
              name="incomeCategory"
              rules={{ required: "Please select" }}
              render={({ field }) => (
                <Select onValueChange={field.onChange} value={field.value}>
                  <SelectTrigger className="w-full my-1 py-3 sm:py-6 cursor-pointer rounded-lg text-sm sm:text-base">
                    <SelectValue placeholder="Select Scenario 1" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem
                      className="cursor-pointer text-sm sm:text-base"
                      value="scenarioA"
                    >
                      Scenario A
                    </SelectItem>
                    <SelectItem
                      className="cursor-pointer text-sm sm:text-base"
                      value="scenarioB"
                    >
                      Scenario B
                    </SelectItem>
                    <SelectItem
                      className="cursor-pointer text-sm sm:text-base"
                      value="scenarioC"
                    >
                      Scenario C
                    </SelectItem>
                  </SelectContent>
                </Select>
              )}
            />
            {errors.incomeCategory && (
              <p className="text-red-500 text-xs mt-1">
                {errors.incomeCategory.message}
              </p>
            )}
          </div>

          <div>
            <label className="text-xs sm:text-base  text-label">
              Income Frequency
            </label>
            <Controller
              control={control}
              name="incomeFrequency"
              rules={{ required: "Please select" }}
              render={({ field }) => (
                <Select onValueChange={field.onChange} value={field.value}>
                  <SelectTrigger className="w-full my-1 py-3 sm:py-6 text-sm sm:text-base cursor-pointer rounded-lg">
                    <SelectValue placeholder="Select Scenario 2" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem
                      className="cursor-pointer text-sm sm:text-base"
                      value="scenarioA"
                    >
                      Scenario A
                    </SelectItem>
                    <SelectItem
                      className="cursor-pointer text-sm sm:text-base"
                      value="scenarioB"
                    >
                      Scenario B
                    </SelectItem>
                    <SelectItem
                      className="cursor-pointer text-sm sm:text-base"
                      value="scenarioC"
                    >
                      Scenario C
                    </SelectItem>
                  </SelectContent>
                </Select>
              )}
            />
            {errors.incomeFrequency && (
              <p className="text-red-500 text-xs mt-1">
                {errors.incomeFrequency.message}
              </p>
            )}
          </div>
          <div className="flex justify-between gap-1 w-full">
            <Label
              htmlFor="map-view"
              className="text-xs sm:text-sm font-normal text-dimSecondaryBlack "
            >
              Mark as recurring to auto-track this income regularly.
            </Label>
            <Switch className="cursor-pointer" id="map-view" />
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

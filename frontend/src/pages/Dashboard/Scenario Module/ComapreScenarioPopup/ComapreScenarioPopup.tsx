import { Button } from "@/components/ui/button";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { CircleX } from "lucide-react";
import { useForm, Controller } from "react-hook-form";
import { useNavigate } from "react-router-dom";

interface CompareScenarioType {
  scenario1: string;
  scenario2: string;
}

export const CompareScenarioPopup = () => {
  const navigate = useNavigate();

  const {
    control,
    handleSubmit,
    formState: { isSubmitting, errors },
    reset,
  } = useForm<CompareScenarioType>({
    defaultValues: {
      scenario1: "",
      scenario2: "",
    },
  });

  const onSubmit = async (data: CompareScenarioType) => {
    console.log("Compare Scenario submitted:", data);
    reset();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/30 backdrop-blur-sm flex justify-center items-center">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-[90%] max-w-md sm:w-[430px] shadow-lg py-6 px-5 sm:p-12 bg-white dark:bg-lightBlack rounded-lg flex flex-col items-center relative"
      >
        <CircleX
          onClick={() => navigate(-1)}
          className="absolute right-2 top-2 sm:right-5 sm:top-5 text-primaryBrown dark:text-white/50 dark:hover:text-white/40 sm:w-8 sm:h-8 cursor-pointer hover:text-primaryBrown/70"
        />

        <h2 className="text-xl sm:text-2xl text-center font-semibold text-secondaryBlack dark:text-white mb-2">
          Compare Scenario
        </h2>
        <p className="text-center text-xs text-dimSecondaryBlack dark:text-white mb-3 sm:mb-7">
          Evaluate Property Paths—All in One View.
        </p>

        <div className="flex flex-col space-y-4 w-full">
          {/* Scenario 1 Dropdown */}
          <div>
            <label className="text-xs  text-label dark:text-white">
              Select Scenario
            </label>
            <Controller
              control={control}
              name="scenario1"
              rules={{ required: "Please select Scenario 1" }}
              render={({ field }) => (
                <Select onValueChange={field.onChange} value={field.value}>
                  <SelectTrigger className="w-full my-1 py-5 cursor-pointer rounded-lg">
                    <SelectValue placeholder="Select Scenario 1" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem className="cursor-pointer" value="scenarioA">
                      Scenario A
                    </SelectItem>
                    <SelectItem className="cursor-pointer" value="scenarioB">
                      Scenario B
                    </SelectItem>
                    <SelectItem className="cursor-pointer" value="scenarioC">
                      Scenario C
                    </SelectItem>
                  </SelectContent>
                </Select>
              )}
            />
            {errors.scenario1 && (
              <p className="text-red-500 text-xs mt-1">
                {errors.scenario1.message}
              </p>
            )}
          </div>

          {/* Scenario 2 Dropdown */}
          <div>
            <label className="text-xs  text-label dark:text-white">
              Select Scenario
            </label>
            <Controller
              control={control}
              name="scenario2"
              rules={{ required: "Please select Scenario 2" }}
              render={({ field }) => (
                <Select onValueChange={field.onChange} value={field.value}>
                  <SelectTrigger className="w-full my-1 py-5 cursor-pointer rounded-lg">
                    <SelectValue placeholder="Select Scenario 2" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem className="cursor-pointer" value="scenarioA">
                      Scenario A
                    </SelectItem>
                    <SelectItem className="cursor-pointer" value="scenarioB">
                      Scenario B
                    </SelectItem>
                    <SelectItem className="cursor-pointer" value="scenarioC">
                      Scenario C
                    </SelectItem>
                  </SelectContent>
                </Select>
              )}
            />
            {errors.scenario2 && (
              <p className="text-red-500 text-xs mt-1">
                {errors.scenario2.message}
              </p>
            )}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-6 w-full">
          <Button
            onClick={() => {
              navigate(-1);
            }}
            variant="outline"
            type="button"
            className="w-full sm:w-1/2 py-4 rounded-lg hover:bg-primaryBrown/80 cursor-pointer text-xs sm:text-sm hover:text-white dark:bg-lightBlack dark:text-white"
          >
            Cancel
          </Button>
          <Button
            onClick={() => {
              navigate("/dashboard/scenarios-list/compare-scenarios");
            }}
            type="submit"
            disabled={isSubmitting}
            className="w-full sm:w-1/2 bg-primaryBrown py-4 rounded-lg hover:bg-primaryBrown/80 cursor-pointer text-xs sm:text-sm text-white"
          >
            Compare Scenario
          </Button>
        </div>
      </form>
    </div>
  );
};

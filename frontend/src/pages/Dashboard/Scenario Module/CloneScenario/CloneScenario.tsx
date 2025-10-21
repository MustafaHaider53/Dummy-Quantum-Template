import { InputField } from "@/components/InputField/InputField";
import { Button } from "@/components/ui/button";
import { CircleX } from "lucide-react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
interface CloneScenarioType {
  currentScenario: string;
  NewScenario: string;
}
export const CloneScenario = () => {
  const navigate = useNavigate();
  const {
    handleSubmit,
    register,
    formState: { isSubmitting},
    reset,
  } = useForm<CloneScenarioType>({
    defaultValues: {
      currentScenario: "Scenario 1",
      NewScenario: "",
    },
  });
  const onSubmit = async (data: any) => {
    // Call API

    console.log("New password submitted:", data.password);
    reset();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/30 backdrop-blur-sm flex justify-center items-center">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className=" w-[360px] md:w-[390px] lg:w-[420px] shadow-lg py-12 px-4 sm:px-8 bg-white dark:bg-lightBlack rounded-lg flex flex-col items-center relative"
      >
        <CircleX
          onClick={() => {
            navigate(-1);
          }}
          className="absolute right-5 top-5 text-primaryBrown w-8 h-8 cursor-pointer hover:text-primaryBrown/80 dark:text-white/50 dark:hover:text-white/40"
        />
        <h2 className="text-xl sm:text-2xl text-center font-semibold text-secondaryBlack dark:text-white mb-2">
          New Scenario
        </h2>
        <p className="text-center text-xs sm:text-sm text-dimSecondaryBlack dark:text-white mb-3 sm:mb-7">
          Create your scenario to begin analysis{" "}
        </p>

        <div className="flex flex-col space-y-4 w-full">
          <InputField
            disabled
            label="Current Scenario"
            placeholder=""
            {...register("currentScenario")}
            className="bg-primaryBrown/60 text-secondaryBlack"
          />
          <InputField
            label="New Scenario"
            placeholder="Enter scenario name"
            {...register("NewScenario")}
          />
        </div>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 my-4 w-full">
          <Button
            onClick={() => {
              navigate(-1);
            }}
            variant="outline"
            type="button"
            disabled={isSubmitting}
            className="w-full sm:w-1/2 py-4 rounded-lg hover:bg-primaryBrown/80 cursor-pointer text-xs sm:text-sm hover:text-white dark:text-white dark:bg-lightBlack"
          >
            Cancel
          </Button>
          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full sm:w-1/2 bg-primaryBrown py-4 rounded-lg hover:bg-primaryBrown/80 cursor-pointer text-xs sm:text-sm text-white"
          >
            Create Scenario
          </Button>
        </div>
      </form>
    </div>
  );
};

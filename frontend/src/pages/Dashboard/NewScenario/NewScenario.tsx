import { InputField } from "@/components/InputField/InputField";
import { Button } from "@/components/ui/button";
import { CircleX } from "lucide-react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
interface NewScenarioType {
  scenarioName: string;
  scenarioDescription: string;
}
export const NewScenario = () => {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { isSubmitting, errors },
    reset,
  } = useForm<NewScenarioType>({
    defaultValues: {
      scenarioName: "",
      scenarioDescription: "",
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
        className="sm:scale-80 scale-75 w-[360px] sm:w-[430px] shadow-lg p-12 bg-white rounded-lg flex flex-col items-center relative"
      >
        <CircleX
          onClick={() => {
            navigate(-1);
          }}
          className="absolute right-5 top-5 text-primaryBrown w-8 h-8 cursor-pointer hover:text-primaryBrown/70"
        />
        <h2 className="text-xl sm:text-2xl text-center font-semibold text-secondaryBlack mb-2">
          New Scenario
        </h2>
        <p className="text-center text-xs text-black/60 mb-3 sm:mb-7">
          Create your scenario to begin analysis{" "}
        </p>

        <div className="flex flex-col space-y-4 w-full">
          <InputField
            label="Scenario Name"
            placeholder="Enter Scenario"
            // {...register("currentpassword")}
          />
          <InputField
            label="Description (optional)"
            placeholder="One line decription"
            // {...register("password")}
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
            className="w-full sm:w-1/2 px-6 py-3 rounded-xl"
          >
            Cancel
          </Button>
          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full sm:w-1/2 bg-primaryBrown py-3 rounded-xl text-white"
          >
            Create Scenario
          </Button>
        </div>
      </form>
    </div>
  );
};

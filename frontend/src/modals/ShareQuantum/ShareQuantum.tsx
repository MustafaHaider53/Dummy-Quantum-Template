import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { InputField } from "@/components/InputField/InputField";
import { useShareQuantum } from "./useShareQuantum";

export interface props {
  id: string | undefined;
  handleToggle?: () => void;
}
export const ShareQuantum = ({ id, handleToggle }: props) => {
  const { formState, handleSubmit, onSubmit, register, setValue, watch } =
    useShareQuantum({ id, handleToggle });
  const { errors, isSubmitting } = formState;

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="sm:space-y-2 py-2 rounded-lg flex flex-col items-center relative"
    >
      {/* Email Address */}
      <InputField
        label="Email Address"
        type="email"
        disabled={!!id}
        placeholder="Enter the email"
        className="text-sm text-black dark:bg-lightBlack dark:text-white"
        {...register("email")}
      />
      {errors.email && (
        <p className="text-xs text-red-500 w-full  sm:mt-[-8px] mb-2">
          {errors.email.message}
        </p>
      )}

      {/* Share To */}
      <div className="  w-full my-">
        <Label className="text-sm sm:text-base  text-label dark:text-white font-normal">
          Share to
        </Label>
        <RadioGroup
          defaultValue="ADVISOR"
          className="border-primaryBrown cursor-pointer flex items-center gap-6 "
          value={watch("role")}
          onValueChange={(val) => {
            setValue("role", val as "ADVISOR" | "PARTNER");
          }}
        >
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="ADVISOR" id="advisor" />
            <Label
              htmlFor="advisor"
              className={`text-label text-xs sm:text-sm font-normal cursor-pointer ${
                watch("role") === "ADVISOR"
                  ? "text-primaryBrown font-medium"
                  : "dark:text-white"
              }`}
            >
              Advisor
            </Label>
          </div>
          <div className="flex items-center space-x-2 ">
            <RadioGroupItem
              value="PARTNER"
              id="partner"
              className="border-primaryBrown cursor-pointer "
            />
            <Label
              htmlFor="partner"
              className={`text-label text-xs sm:text-sm font-normal cursor-pointer ${
                watch("role") === "PARTNER"
                  ? "text-primaryBrown font-medium"
                  : "dark:text-white "
              }`}
            >
              Partner
            </Label>
          </div>
        </RadioGroup>
        {errors.role && (
          <p className="text-xs text-red-500 mt-[-14px] mb-2">
            {errors.role.message}
          </p>
        )}
        <div className="my-2">
          <InputField
            label="Assigned Role"
            type="text"
            disabled
            className=" text-secondaryBlack bg-dimBrown dark:border-none text-sm mt-1"
            value={`${watch("role") === "PARTNER" ? "Can edit" : "View only"}`}
          />
        </div>
      </div>

      {/* Buttons */}
      <div className="flex flex-col sm:flex-row  gap-2 mt- w-full mt-4">
        <Button
          variant="outline"
          className="w-full sm:w-1/2 text-sm sm:text-base text-primaryBrown border-primaryBrown hover:text-primaryBrown hover:bg-primaryBrown/20 py-4 sm:py-[27px]  rounded-xl cursor-pointer   disabled:select-none dark:text-white dark:bg-lightBlack"
          type="button"
          onClick={handleToggle}
        >
          Cancel
        </Button>

        <Button
          className="w-full sm:w-1/2 text-sm sm:text-base bg-primaryBrown hover:bg-primaryBrown/80 py-4 sm:py-[27px] sm:px-[117px] rounded-xl cursor-pointer  disabled:select-none"
          type="submit"
          disabled={isSubmitting}
        >
          {id ? "Update Role" : "Send Invite"}
        </Button>
      </div>
    </form>
  );
};

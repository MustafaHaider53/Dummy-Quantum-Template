import { CircleX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { InputField } from "@/components/InputField/InputField";
import { useShareQuantum } from "./useShareQuantum";

export const ShareQuantum = () => {
  const {
    formState,
    handleSubmit,
    onSubmit,
    register,
    setValue,
    watch,
    handleCancel,
  } = useShareQuantum();
  const { errors, isSubmitting } = formState;
  return (
    <div className="fixed inset-0 z-50 bg-black/30 backdrop-blur-sm flex justify-center items-center">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="sm:space-y-2 w-[360px] md:w-[390px] lg:w-[420px] shadow-lg py-12 px-4 sm:px-8 bg-white dark:bg-lightBlack rounded-lg flex flex-col items-center relative"
      >
        {/* Close Button */}
        <CircleX
          onClick={handleCancel}
          className="absolute right-5 top-5 text-primaryBrown dark:text-white/50 w-6 h-6 sm:w-8 sm:h-8 cursor-pointer hover:text-primaryBrown/70 dark:hover:text-white/40"
        />

        {/* Heading */}
        <div className="text-center space-y-2 mb-3 sm:mb-5">
          <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-center font-semibold text-secondaryBlack dark:text-white">
            Share Quantum
          </h2>
          <p className="text-xs sm:text-sm text-dimSecondaryBlack dark:text-white/80">
            Share You Portal To Advisor Or Partner.
          </p>
        </div>

        {/* Email Address */}
        <InputField
          label="Email Address"
          type="email"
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
        <div className="space-y-2  w-full my-1">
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
          <InputField
            label="Assigned Role"
            type="text"
            disabled
            className=" text-secondaryBlack bg-dimBrown dark:border-none"
            value={`${watch("role") === "PARTNER" ? "Can edit" : "View only"}`}
          />
        </div>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row  gap-2 mt- w-full mt-4">
          <Button
            variant="outline"
            className="w-full sm:w-1/2 text-sm sm:text-base text-primaryBrown border-primaryBrown hover:text-primaryBrown hover:bg-primaryBrown/20 py-4 sm:py-6 rounded-xl cursor-pointer   disabled:select-none dark:text-white dark:bg-lightBlack"
            type="button"
            onClick={handleCancel}
          >
            Cancel
          </Button>
          <Button
            className="w-full sm:w-1/2 text-sm sm:text-base bg-primaryBrown hover:bg-primaryBrown/80 py-4 sm:py-6 rounded-xl cursor-pointer  disabled:select-none"
            type="submit"
            disabled={isSubmitting}
          >
            Send Invite
          </Button>
        </div>
      </form>
    </div>
  );
};

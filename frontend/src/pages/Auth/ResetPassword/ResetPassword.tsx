import React from "react";
import { InputField } from "@/components/InputField/InputField";
import { Button } from "@/components/ui/button";
import { useResetPassword } from "./useResetPassword";

export const ResetPassword: React.FC = () => {
  const { formState, handleSubmit, onSubmit, register } = useResetPassword();
  const { errors, isSubmitting } = formState;
  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="sm:space-y-2 w-[360px] md:w-[390px] lg:w-[490px] shadow-lg py-12 px-4 sm:px-8 bg-white dark:bg-lightBlack rounded-lg flex flex-col items-center"
    >
      <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-center font-semibold text-secondaryBlack dark:text-white mb-2">
        Create New Password
      </h2>
      <p className="text-center text-xs sm:text-sm text-dimSecondaryBlack dark:text-white mb-3 sm:mb-7">
        Your new password must be different from previously used password.
      </p>

      <div className="flex flex-col space-y-2 w-full">
        <InputField
          label="New password"
          placeholder="********"
          {...register("password")}
          showPasswordToggle
        />
        {errors.password && (
          <p className="text-red-500 text-xs w-full mt-[-12px] mb-2">
            {errors.password.message}
          </p>
        )}
        <InputField
          label="Confirm password"
          placeholder="********"
          {...register("confirmPassword")}
          showPasswordToggle
        />
        {errors.confirmPassword && (
          <p className="text-red-500 text-xs w-full mt-[-12px] mb-2">
            {errors.confirmPassword.message}
          </p>
        )}
      </div>

      <div className="flex items-start relative justify-end space-x-2 text-dimSecondaryBlack dark:text-white w-full mb-7 select-none">
        <label className="text-xs sm:text-sm ">Both passwords should match.</label>
      </div>

      <Button
        type="submit"
        disabled={isSubmitting}
        className="w-full text-sm sm:text-base bg-primaryBrown hover:bg-primaryBrown/80 py-4 sm:py-6 rounded-xl cursor-pointer my-3"
      >
        Continue
      </Button>
    </form>
  );
};

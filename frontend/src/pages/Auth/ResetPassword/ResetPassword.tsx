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
      className="sm:space-y-2 w-[360px] md:w-[390px] lg:w-[420px] shadow-lg py-12 px-4 sm:px-8 bg-white rounded-lg flex flex-col items-center"
    >
      <h2 className="text-lg sm:text-xl lg:text-2xl text-center font-semibold text-secondaryBlack mb-2">
        Create New Password
      </h2>
      <p className="text-center text-[11px] sm:text-xs text-black/60 mb-3 sm:mb-7">
        Your new password must be different from previously used password.
      </p>

      <div className="flex flex-col space-y-4 w-full">
        <InputField
          label="New password"
          placeholder="********"
          {...register("password")}
          showPasswordToggle
        />
        {errors.password && (
          <p className="text-red-500 text-xs w-full mt-[-6px] mb-2">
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
          <p className="text-red-500 text-xs w-full mt-[-6px] mb-2">
            {errors.confirmPassword.message}
          </p>
        )}
      </div>

      <div className="flex items-start relative justify-end space-x-2 text-black/60 w-full mb-7">
        <label className="text-[11px] sm:text-xs mt-1 sm:mt-2">Both passwords should match.</label>
      </div>

      <Button
        type="submit"
        disabled={isSubmitting}
        className="w-full text-xs sm:text-sm bg-primaryBrown hover:bg-primaryBrown/80 py-4 sm:py-6 rounded-xl cursor-pointer my-3"
      >
        Continue
      </Button>
    </form>
  );
};

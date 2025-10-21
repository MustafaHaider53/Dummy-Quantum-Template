import React from "react";
import { InputField } from "@/components/InputField/InputField";
import { Button } from "@/components/ui/button";
import { useForgotPassword } from "./useForgotPassword";
export const ForgotPassword: React.FC = () => {
  const { formState, handleSubmit, onSubmit, register } = useForgotPassword();
  const { errors, isSubmitting } = formState;
  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="sm:space-y-2 w-[360px] md:w-[390px] lg:w-[420px] shadow-lg py-12 px-4 sm:px-8 bg-white dark:bg-lightBlack rounded-lg flex flex-col items-center"
    >
      <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-center font-semibold text-secondaryBlack dark:text-white">
        Forgot Password?
      </h2>

      <p className="text-center text-xs sm:text-sm text-dimSecondaryBlack dark:text-white mb-3 sm:mb-7">
        Enter the email address associated with your account.
      </p>

      <InputField
        label="Email address"
        {...register("email")}
        placeholder="abc@gmail.com"
      />
      {errors.email && (
        <p className="text-red-500 text-xs w-full mt-[-12px] mb-2">
          {errors.email.message}
        </p>
      )}

      <Button
        type="submit"
        disabled={isSubmitting}
        className="w-full text-xs sm:text-base bg-primaryBrown hover:bg-primaryBrown/80 py-4 sm:py-6 rounded-xl cursor-pointer my-3"
      >
        Continue
      </Button>
    </form>
  );
};

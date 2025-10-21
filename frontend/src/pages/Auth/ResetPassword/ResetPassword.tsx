import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  forgotPassword,
  type ForgotPasswordData,
} from "@/validators/auth-validator";
import { InputField } from "@/components/InputField/InputField";
import { Button } from "@/components/ui/button";

export const ResetPassword: React.FC = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordData>({
    resolver: zodResolver(forgotPassword),
    defaultValues: {
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = async (data: ForgotPasswordData) => {
    // Call API with reset token + data.password
    // Backend checks token and old password and returns error if same
    console.log("New password submitted:", data.password);
  };
  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="sm:scale-80 scale-75 w-[360px] sm:w-[430px] shadow-lg p-12 bg-white rounded-lg flex flex-col items-center"
    >
      <h2 className="text-xl sm:text-2xl text-center font-semibold text-secondaryBlack mb-2">
        Create New Password
      </h2>
      <p className="text-center text-xs text-black/60 mb-3 sm:mb-7">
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
        <label className="text-xs ml-1">Both passwords should match.</label>
      </div>

      <Button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-primaryBrown py-6 rounded-xl cursor-pointer"
      >
        Continue
      </Button>
    </form>
  );
};

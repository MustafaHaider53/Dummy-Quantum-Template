import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  forgotEmailSchema,
  type ForgotEmailData,
} from "@/validators/auth-validator";
import { InputField } from "@/components/InputField/InputField";
import { Button } from "@/components/ui/button";

export const ForgotPassword: React.FC = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotEmailData>({
    resolver: zodResolver(forgotEmailSchema),
    mode: "onBlur",
    defaultValues: { email: "" },
  });

  const onSubmit = (data: ForgotEmailData) => {
    console.log("Submitted Email:", data.email);
    // TODO: call your API or toast success message here
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="sm:scale-80 scale-75 sm:space-y-2 w-[360px] sm:w-[430px] shadow-lg p-12 bg-white rounded-lg flex flex-col items-center"
    >
      <h2 className="text-2xl text-center font-semibold text-secondaryBlack">
        Forgot Password?
      </h2>

      <p className="text-center text-xs text-black/60 mb-3 sm:mb-7">
        Enter the email address associated with your account.
      </p>

      <InputField
        label="Email address"
        {...register("email")}
        placeholder="abc@gmail.com"
      />
      {errors.email && (
        <p className="text-red-500 text-xs w-full mt-[-6px] mb-2">
          {errors.email.message}
        </p>
      )}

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

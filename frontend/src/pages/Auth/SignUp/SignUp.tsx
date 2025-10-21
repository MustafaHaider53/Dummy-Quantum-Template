import React from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { zodResolver } from "@hookform/resolvers/zod";
import { signUpSchema, type SignUpData } from "@/validators/auth-validator";
import { InputField } from "@/components/InputField/InputField";
import { Checkbox } from "@radix-ui/react-checkbox";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";

export const SignUp: React.FC = () => {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setValue,
    watch,
    reset,
  } = useForm<SignUpData>({
    resolver: zodResolver(signUpSchema),
    mode: "onBlur",
    defaultValues: {
      email: "",
      password: "",
      confirmPassword: "",
      accountType: "User", // default or ""
    },
  });

  const accountType = watch("accountType");

  const onSubmit = (data: SignUpData) => {
    console.log("Valid data:", data);
    reset();
    navigate("/login");
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="sm:scale-80 scale-75 sm:space-y-2 w-[360px] sm:w-[430px] shadow-lg p-12 bg-white rounded-lg flex flex-col items-center"
    >
      <h2 className="text-2xl text-center font-semibold text-secondaryBlack mb-3 sm:mb-7">
        Sign Up to Create Account
      </h2>

      <InputField
        label="Email address"
        placeholder="abc@gmail.com"
        {...register("email")}
      />
      {errors.email && (
        <p className="text-red-500 text-xs w-full mt-[-6px] mb-2">
          {errors.email.message}
        </p>
      )}

      <div className="space-y-1 w-full">
        <label className="text-sm font-medium text-black/60">
          Account Type
        </label>
        <Select
          value={accountType}
          onValueChange={(val) =>
            setValue("accountType", val as SignUpData["accountType"], {
              shouldValidate: true,
            })
          }
        >
          <SelectTrigger className="w-full text-sm py-6 rounded-xl text-black/60 mb-2 my-1 cursor-pointer">
            <SelectValue placeholder="Select role..." />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Advisor" className="cursor-pointer">Advisor</SelectItem>
            <SelectItem value="Admin" className="cursor-pointer">Admin</SelectItem>
            <SelectItem value="User" className="cursor-pointer">User</SelectItem>
          </SelectContent>
        </Select>
        {errors.accountType && (
          <p className="text-red-500 text-xs">{errors.accountType.message}</p>
        )}
      </div>

      <InputField
        label="Password"
        placeholder="********"
        showPasswordToggle
        type="password"
        {...register("password")}
      />
      {errors.password && (
        <p className="text-red-500 text-xs w-full mt-[-6px] mb-2">
          {errors.password.message}
        </p>
      )}

      <InputField
        label="Confirm password"
        placeholder="********"
        showPasswordToggle
        type="password"
        {...register("confirmPassword")}
      />
      {errors.confirmPassword && (
        <p className="text-red-500 text-xs w-full mt-[-6px] mb-2">
          {errors.confirmPassword.message}
        </p>
      )}

      {/* Terms (Optional: Hook up RHF if needed) */}
      <div className="flex items-start space-x-2 text-black/60 relative mb-2 sm:mb-4">
        <Checkbox
          id="terms"
          className="relative top-0.5 data-[state=checked]:bg-primaryBrown data-[state=checked]:border-none cursor-pointer"
        />
        <label htmlFor="terms" className="text-[12px] w-full">
          By signing up, I agree to the Terms & Conditions Privacy Policy
        </label>
      </div>

      <Button
        disabled={isSubmitting}
        type="submit"
        className="w-full bg-primaryBrown py-6 rounded-xl cursor-pointer"
      >
        Sign Up
      </Button>

      <p className="text-sm text-center text-black/60">
        Already have an account?{" "}
        <Link to="/login" className="underline text-primaryBrown font-semibold">
          Sign In
        </Link>
      </p>
    </form>
  );
};

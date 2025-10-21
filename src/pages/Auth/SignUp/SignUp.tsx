import React from "react";
import { Link, useNavigate } from "react-router-dom"; // import useNavigate
import { useAuthStore } from "@/store/store";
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
  // Get auth form state and actions from Zustand store
  const { email, password, confirmPassword, accountType, setField, resetForm } =
    useAuthStore();

  // React Router hook for navigation
  const navigate = useNavigate();

  // State to hold validation errors
  const [errors, setErrors] = React.useState<
    Partial<Record<keyof SignUpData, string>>
  >({});

  // Handle form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Validate form data using Zod schema
    const result = signUpSchema.safeParse({
      email,
      password,
      confirmPassword,
      accountType,
    });
    if (!result.success) {
      // If validation fails, collect errors and set them in state
      const errs: typeof errors = {};
      result.error.errors.forEach((err) => {
        const key = err.path[0] as keyof SignUpData;
        errs[key] = err.message;
      });
      setErrors(errs);
      return;
    }
    // If validation passes, clear errors, log data, reset form, and navigate to login
    setErrors({});
    console.log("Valid data:", result.data);
    resetForm();
    navigate("/login"); // navigate to login page after successful signup
  };

  // Handle input field changes and update store
  function handleChange(field: keyof SignUpData) {
    return (e: React.ChangeEvent<HTMLInputElement>) => {
      setField(field, e.target.value);
    };
  }

  // Handle select (dropdown) changes and update store
  function handleSelectChange(field: keyof SignUpData) {
    return (val: string) => setField(field, val);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="sm:scale-80 scale-75 sm:space-y-2 w-[360px] sm:w-[430px] shadow-lg p-12 bg-white rounded-lg flex flex-col items-center"
    >
      {/* Form title */}
      <h2 className="text-2xl text-center font-semibold text-secondaryBlack mb-3 sm:mb-7">
        Sign Up to Create Account
      </h2>

      {/* Email input field */}
      <InputField
        label="Email address"
        placeholder="abc@gmail.com"
        value={email}
        onChange={handleChange("email")}
      />
      {errors.email && (
        <p className="text-red-500 text-xs w-full mt-[-6px] mb-2">
          {errors.email}
        </p>
      )}

      {/* Account type select dropdown */}
      <div className="space-y-1 w-full">
        <label className="text-sm font-medium text-black/60">
          Account Type
        </label>
        <Select
          defaultValue={accountType}
          onValueChange={handleSelectChange("accountType")}
        >
          <SelectTrigger className="w-full text-sm py-6 rounded-xl text-black/60 mb-2 my-1">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Advisor">Advisor</SelectItem>
            <SelectItem value="Admin">Admin</SelectItem>
            <SelectItem value="User">User</SelectItem>
          </SelectContent>
        </Select>
        {errors.accountType && (
          <p className="text-red-500 text-xs">{errors.accountType}</p>
        )}
      </div>

      {/* Password input field */}
      <InputField
        label="Password"
        placeholder="********"
        showPasswordToggle
        value={password}
        onChange={handleChange("password")}
      />
      {errors.password && (
        <p className="text-red-500 text-xs w-full mt-[-6px] mb-2">
          {errors.password}
        </p>
      )}

      {/* Confirm password input field */}
      <InputField
        label="Confirm password"
        placeholder="********"
        showPasswordToggle
        value={confirmPassword}
        onChange={handleChange("confirmPassword")}
      />
      {errors.confirmPassword && (
        <p className="text-red-500 text-xs w-full mt-[-6px] mb-2">
          {errors.confirmPassword}
        </p>
      )}

      {/* Terms and conditions checkbox */}
      <div className="flex items-start space-x-2 text-black/60 relative mb-2 sm:mb-4">
        <Checkbox
          id="terms"
          className="relative top-0.5 data-[state=checked]:bg-primaryBrown data-[state=checked]:border-none cursor-pointer"
        />
        <label htmlFor="terms" className="text-[12px] w-full">
          By signing up, I agree to the Terms & Conditions Privacy Policy
        </label>
      </div>

      {/* Submit button */}
      <Button
        type="submit"
        className="w-full bg-primaryBrown py-6 rounded-xl cursor-pointer"
      >
        Sign Up
      </Button>

      {/* Link to login page */}
      <p className="text-sm text-center text-black/60">
        Already have an account?{" "}
        <Link to="/login" className="underline text-primaryBrown font-semibold">
          Sign In
        </Link>
      </p>
    </form>
  );
};

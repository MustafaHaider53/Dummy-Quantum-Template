import React, { useState } from "react";
import { Link } from "react-router-dom";
import { InputField } from "@/components/InputField/InputField";
import { Checkbox } from "@radix-ui/react-checkbox";
import { Button } from "@/components/ui/button";
import { useSignUp } from "./useSignUp";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
export const SignUp: React.FC = () => {
  const { formState, handleSubmit, onSubmit, register, setValue } = useSignUp();
  const { errors, isSubmitting } = formState;
  const [phone, setPhone] = useState("");
  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className=" sm:space-y-1 w-[360px] sm:w-[430px] lg:w-[420px] shadow-lg py-12 px-4 sm:px-8  sm:py-6 bg-white rounded-lg flex flex-col items-center  "
    >
      <h2 className="text-md sm:text-xl lg:text-2xl text-center font-semibold text-secondaryBlack mb-3 sm:mb-4 xl:mb-6">
        Sign Up to Create Account
      </h2>

      <InputField
        label="Email address"
        placeholder="abc@gmail.com"
        {...register("email")}
      />
      {errors.email && (
        <p className="text-red-500 text-xs w-full mt-[-6px] mb-1">
          {errors.email.message}
        </p>
      )}

      <div className="space-y-1 w-full">
        <div className="w-full">
          <label className="text-xs font-medium text-black/60">
            Phone Number
          </label>
          <div className="flex gap-2">
            <PhoneInput
              country={"us"}
              searchClass="true"
              value={phone}
              onChange={(value) => {
                const formattedValue = value.startsWith("+")
                  ? value
                  : `+${value}`;
                setPhone(formattedValue); // Set local state
                setValue("phone", formattedValue, { shouldValidate: true }); // Set RHF form value
              }}
              inputStyle={{
                width: "100%",
                height: "40px",
                fontSize: "14px",
                borderRadius: "0.6rem",
                border: "1px solid #ccc",
                paddingLeft: "48px",
              }}
            />
          </div>
          <div>
            {errors.phone && (
              <p className="text-red-500 text-xs w-full mt-[6px]  mb-1">
                {errors.phone.message}
              </p>
            )}
          </div>
        </div>
      </div>

      <InputField
        label="Password"
        placeholder="********"
        showPasswordToggle
        type="password"
        {...register("password")}
      />
      {errors.password && (
        <p className="text-red-500 text-xs w-full mt-[-6px] mb-1">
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
      <div className="flex items-start space-x-2 text-black/60 relative mb-1 sm:mb-2">
        <Checkbox
          id="terms"
          className="relative top-0.5 data-[state=checked]:bg-primaryBrown data-[state=checked]:border-none cursor-pointer"
        />
        <label htmlFor="terms" className="text-[8px] mb-2 sm:text-[12px] w-full">
          By signing up, I agree to the Terms & Conditions Privacy Policy
        </label>
      </div>

      <Button
        disabled={isSubmitting}
        type="submit"
        className="w-full text-xs sm:text-sm bg-primaryBrown hover:bg-primaryBrown/80 py-4 sm:py-6 rounded-xl cursor-pointer mb-2 sm:mb-3"
      >
        Sign Up
      </Button>

      <p className="text-xs sm:text-sm text-center text-black/60">
        Already have an account?{" "}
        <Link to="/login" className="underline text-primaryBrown font-semibold">
          Sign In
        </Link>
      </p>
    </form>
  );
};

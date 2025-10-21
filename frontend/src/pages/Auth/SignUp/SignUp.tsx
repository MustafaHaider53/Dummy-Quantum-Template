import React, { useState } from "react";
import { Link } from "react-router-dom";
import { InputField } from "@/components/InputField/InputField";

import { Button } from "@/components/ui/button";
import { useSignUp } from "./useSignUp";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import { Label } from "@radix-ui/react-label";
import { Checkbox } from "@/components/ui/checkbox";
import { Controller } from "react-hook-form";
export const SignUp: React.FC = () => {
  const { formState, handleSubmit, onSubmit, register, setValue, control } =
    useSignUp();
  const { errors, isSubmitting } = formState;
  const [phone, setPhone] = useState("");
  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className=" sm:space-y-1 w-[360px] sm:w-[430px] lg:w-[470px] shadow-lg py-12 px-4 sm:px-8  sm:py-6 lg:py-10 bg-white dark:bg-lightBlack rounded-lg flex flex-col items-center  "
    >
      <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-center font-semibold text-secondaryBlack dark:text-white mb-3 sm:mb-4 xl:mb-6">
        Sign Up to Create Account
      </h2>

      <InputField
        label="Email address"
        placeholder="abc@gmail.com"
        {...register("email")}
      />
      {errors.email && (
        <p className="text-red-500 text-xs w-full mt-[-12px] mb-1">
          {errors.email.message}
        </p>
      )}

      <div className="space-y-1 w-full">
        <div className="w-full">
          <Label className="text-xs sm:text-base font-normal text-label dark:text-white ">
            Phone number
          </Label>
          <div className="flex gap-2 my-1">
            <PhoneInput
              country={"us"}
              searchClass="true"
              value={phone}
              onChange={(value) => {
                const formattedValue = value.startsWith("+")
                  ? value
                  : `+${value}`;
                setPhone(formattedValue);
                setValue("phone", formattedValue, { shouldValidate: true });
              }}
              containerClass="w-full rounded-lg border h-12  dark:bg-lightBlack"
              inputClass="!w-full !h-full !text-sm sm:!text-base !pl-12 !rounded-lg dark:!bg-transparent dark:text-white"
              buttonClass="!border-none !bg-transparent hover:!bg-transparent focus:!bg-transparent dark:!bg-transparent dark:hover:!bg-transparent dark:focus:!bg-transparent !rounded-lg"
            />
          </div>
          <div>
            {errors.phone && (
              <p className="text-red-500 text-xs w-full mt-[-2px] mb-1">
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
        <p className="text-red-500 text-xs w-full mt-[-12px] mb-1">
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
        <p className="text-red-500 text-xs w-full mt-[-12px] mb-2">
          {errors.confirmPassword.message}
        </p>
      )}

      {/* Terms (Optional: Hook up RHF if needed) */}
      <Controller
        control={control}
        name="terms"
        render={({ field: { onChange, value } }) => (
          <div className="flex items-start space-x-2 text-shadow-dimSecondaryBlack relative mb-1 sm:mb-2">
            <Checkbox
              id="terms"
              checked={value}
              onCheckedChange={(checked) => onChange(!!checked)}
              className="mx-1 mt-0.5 data-[state=checked]:bg-primaryBrown dark:data-[state=checked]:bg-primaryBrown data-[state=checked]:border-none cursor-pointer size-4"
            />
            <Label
              htmlFor="terms"
              className="text-xs mb-2 sm:text-sm w-full cursor-pointer text-dimSecondaryBlack dark:text-white"
            >
              By signing up, I agree to the Terms & Conditions Privacy Policy
            </Label>
          </div>
        )}
      />
      {errors.terms && (
        <p className="text-red-500 text-xs w-full mt-[-18px] mb-2">
          {errors.terms.message}
        </p>
      )}

      <Button
        disabled={isSubmitting}
        type="submit"
        className="w-full text-sm sm:text-base bg-primaryBrown hover:bg-primaryBrown/80 py-4 sm:py-6 rounded-xl cursor-pointer mb-2 sm:mb-3 disabled:select-none"
      >
        Sign Up
      </Button>

      <p className="text-xs sm:text-sm text-center text-dimSecondaryBlack dark:text-white">
        Already have an account?{" "}
        <Link to="/login" className="underline text-primaryBrown font-semibold">
          Sign In
        </Link>
      </p>
    </form>
  );
};

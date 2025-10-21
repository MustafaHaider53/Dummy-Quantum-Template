import React from "react";
import { InputField } from "@/components/InputField/InputField";
import { Button } from "@/components/ui/button";
import { useOTPVerification } from "./useOTPVerification";

export const OTPVerification: React.FC = () => {
  const {
    formState,
    handleResend,
    handleSubmit,
    onSubmit,
    register,
    resendState,
  } = useOTPVerification();
  const { errors, isSubmitting } = formState;
  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="sm:space-y-2 w-[360px] md:w-[390px] lg:w-[420px] shadow-lg py-12 px-4 sm:px-8 bg-white rounded-lg flex flex-col items-center"
    >
      <h2 className="text-lg sm:text-xl lg:text-2xl text-center font-semibold text-secondaryBlack ">
        OTP Verification
      </h2>
      <p className="text-center text-[11px] sm:text-xs text-black/60 mb-3 sm:mb-7">
        Enter the verification code we just sent to your email address.
      </p>

      <InputField
        label="Verification Code"
        {...register("otp")}
        placeholder="023322"
        maxLength={6}
        inputMode="numeric"
        pattern="\d*"
      />
      {errors.otp && (
        <p className="text-red-500 text-xs w-full mt-[-6px] mb-2">
          {errors.otp.message}
        </p>
      )}

      <Button
        type="submit"
        disabled={isSubmitting}
        className="w-full text-xs sm:text-sm bg-primaryBrown hover:bg-primaryBrown/80 py-4 sm:py-6 rounded-xl cursor-pointer my-3"
      >
        Verify Code
      </Button>

      <div className="mt-0 flex justify-center items-center gap-1 sm:gap-2 text-xs sm:text-sm text-black/60">
        <span>Didn't receive code?</span>
        <Button
          type="button"
          onClick={handleResend}
          disabled={resendState.cooldown}
          variant="ghost"
          className="text-primaryBrown font-semibold hover:underline hover:text-primaryBrown hover:bg-transparent cursor-pointer text-xs sm:text-sm p-0 h-auto"
        >
          {resendState.cooldown
            ? `Resend in ${resendState.secondsLeft}s`
            : "Resend"}
        </Button>
      </div>
    </form>
  );
};

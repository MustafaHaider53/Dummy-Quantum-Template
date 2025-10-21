import React from "react";
import { InputField } from "@/components/InputField/InputField";
import { Button } from "@/components/ui/button";
import { useVerificationCode } from "./useVerificationCode";

export const VerificationCode: React.FC = () => {
  const {
    formState,
    handleResend,
    handleSubmit,
    onSubmit,
    register,
    resendState,
  } = useVerificationCode();
  const { errors, isSubmitting } = formState;
  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="sm:space-y-2 w-[360px] md:w-[390px] lg:w-[420px] shadow-lg py-12 px-4 sm:px-8 bg-white rounded-lg flex flex-col items-center"
    >
      <h2 className="text-lg sm:text-xl lg:text-2xl text-center font-semibold text-secondaryBlack my-1">
        Multi Factor Authenticator
      </h2>

      <p className="text-center text-[11px] sm:text-xs text-black/60 mb-3 sm:mb-7">
        Enter the code that you see in your authenticator app
      </p>

      <InputField
        label="Verification Code"
        {...register("otp")}
        placeholder="023322"
        maxLength={6}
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

      <div className="mt-0 flex justify-center items-center space-x-2 text-sm text-black/60">
        <span>Didn't receive code?</span>
        <Button
          type="button"
          onClick={handleResend}
          disabled={resendState.cooldown}
          variant="ghost"
          className="text-primaryBrown font-semibold cursor-pointer hover:bg-transparent hover:text-primaryBrown p-0 text-xs sm:text-sm hover:underline"
        >
          {resendState.cooldown
            ? `Resend in ${resendState.secondsLeft}s`
            : "Resend"}
        </Button>
      </div>
    </form>
  );
};

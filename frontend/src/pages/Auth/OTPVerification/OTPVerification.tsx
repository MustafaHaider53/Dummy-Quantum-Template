import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { codeSchema, type CodeData } from "@/validators/auth-validator";
import { InputField } from "@/components/InputField/InputField";
import { Button } from "@/components/ui/button";

export const OTPVerification: React.FC = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CodeData>({
    resolver: zodResolver(codeSchema),
    mode: "onChange",
    defaultValues: {
      verificationCode: "",
    },
  });

  const [resendState, setResendState] = useState({
    cooldown: false,
    secondsLeft: 0,
  });

  const onSubmit = (data: CodeData) => {
    console.log("Verifying OTP:", data.verificationCode);
    // Add actual OTP verification logic here
  };

  const handleResend = () => {
    if (resendState.cooldown) return;

    console.log("Resending verification code...");
    // TODO: call your API here

    setResendState({
      cooldown: true,
      secondsLeft: 30,
    });
  };

  // Countdown effect
  useEffect(() => {
    if (!resendState.cooldown) return;

    const interval = setInterval(() => {
      setResendState((prev) => {
        if (prev.secondsLeft <= 1) {
          clearInterval(interval);
          return {
            cooldown: false,
            secondsLeft: 0,
          };
        }

        return {
          ...prev,
          secondsLeft: prev.secondsLeft - 1,
        };
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [resendState.cooldown]);

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="sm:scale-80 scale-75 sm:space-y-2 w-[360px] sm:w-[430px] shadow-lg p-12 bg-white rounded-lg flex flex-col items-center"
    >
      <h2 className="text-2xl text-center font-semibold text-secondaryBlack">
        OTP Verification
      </h2>
      <p className="text-center text-xs text-black/60 mb-3 sm:mb-7">
        Enter the verification code we just sent to your email address.
      </p>

      <InputField
        label="Verification Code"
        {...register("verificationCode")}
        placeholder="023322"
        maxLength={6}
        inputMode="numeric"
        pattern="\d*"
      />
      {errors.verificationCode && (
        <p className="text-red-500 text-xs w-full mt-[-6px] mb-2">
          {errors.verificationCode.message}
        </p>
      )}

      <Button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-primaryBrown py-6 rounded-xl cursor-pointer"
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
          className="text-primaryBrown font-semibold hover:underline hover:text-primaryBrown hover:bg-transparent cursor-pointer p-0 h-auto"
        >
          {resendState.cooldown
            ? `Resend in ${resendState.secondsLeft}s`
            : "Resend"}
        </Button>
      </div>
    </form>
  );
};

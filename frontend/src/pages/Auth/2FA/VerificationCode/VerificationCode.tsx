import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { InputField } from "@/components/InputField/InputField";
import { Button } from "@/components/ui/button";
import { zodResolver } from "@hookform/resolvers/zod";
import { codeSchema, type CodeData } from "@/validators/auth-validator";
export const VerificationCode: React.FC = () => {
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

  const handleResend = () => {
    if (resendState.cooldown) return;

    console.log("Resending verification code...");
    // TODO: call your API here

    setResendState({
      cooldown: true,
      secondsLeft: 30,
    });
  };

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

  const onSubmit = (data: CodeData) => {
    console.log("Verification Code:", data.verificationCode);
    // Add API call or next-step navigation logic here
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="sm:scale-80 scale-75 sm:space-y-2 w-[360px] sm:w-[430px] shadow-lg p-12 bg-white rounded-lg flex flex-col items-center"
    >
      <h2 className="text-2xl text-center font-semibold text-secondaryBlack">
        Multi Factor Authenticator
      </h2>

      <p className="text-center text-sm text-black/60 mb-3 sm:mb-7">
        Enter the code that you see in your authenticator app
      </p>

      <InputField
        label="Verification Code"
        {...register("verificationCode")}
        placeholder="023322"
        maxLength={6}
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
          className="text-primaryBrown font-semibold cursor-pointer hover:bg-transparent hover:text-primaryBrown p-0 hover:underline"
        >
          {resendState.cooldown
            ? `Resend in ${resendState.secondsLeft}s`
            : "Resend"}
        </Button>
      </div>
    </form>
  );
};

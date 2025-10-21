import { otpVerification, forgotPassword } from "@/services/authService";
import { type CodeData, codeSchema } from "@/validators/auth-validator";
import { zodResolver } from "@hookform/resolvers/zod";
import { AxiosError } from "axios";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useNavigate, useLocation } from "react-router-dom";

export const useOTPVerification = () => {
  const navigate = useNavigate();
  const { register, handleSubmit, formState, reset } = useForm<CodeData>({
    resolver: zodResolver(codeSchema),
    mode: "onChange",
    defaultValues: {
      otp: "",
    },
  });

  const [resendState, setResendState] = useState({
    cooldown: false,
    secondsLeft: 0,
  });

  const onSubmit = async (data: CodeData) => {
    try {
      const response = await otpVerification(data);

      if (response) {
        toast.success(response.detail);
        reset();
        navigate("/reset-password", {
          state: { verification_code: data.otp },
        });
      } else {
        toast.error("Verification failed. Please try again.");
      }
    } catch (error: unknown) {
      console.error("OTP verification error:", error);
      if (error instanceof AxiosError) {
        const errorMessage =
          error?.response?.data?.message ||
          error?.message ||
          "Something went wrong during OTP verification.";
        toast.error(errorMessage);
      } else {
        toast.error("Something went wrong.");
      }
    }
  };
  const location = useLocation();
  const email = location.state?.email;
  const handleResend = async () => {
    if (resendState.cooldown) return;

    try {
      const response = await forgotPassword({ email });
      if (response && response.detail) {
        toast.success("Verification code resent!");
      } else {
        toast.error("Unexpected server response.");
      }
      setResendState({
        cooldown: true,
        secondsLeft: 60,
      });
    } catch (error: any) {
      console.error("Resend error:", error);
      toast.error(error.response?.data?.message || "Failed to resend code.");
    }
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
  return {
    register,
    handleSubmit,
    formState,
    handleResend,
    onSubmit,
    resendState,
  };
};

import { otpVerification, forgotPassword } from "@/services/authService";
import { type CodeData, codeSchema } from "@/validators/auth-validator";
import { zodResolver } from "@hookform/resolvers/zod";
import { AxiosError } from "axios";
import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, useLocation } from "react-router-dom";
import toast from "react-hot-toast";
import { debounce } from "lodash";

export const useOTPVerification = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const email = location.state?.email;

  // Use state instead of ref for better React integration
  const [isVerifying, setIsVerifying] = useState(false);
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

  const submitOTP = async (data: CodeData) => {
    if (isVerifying) return; // Prevent multiple submissions

    setIsVerifying(true);

    try {
      toast.dismiss(); // Clear all existing toasts
      const response = await otpVerification(data);

      if (response) {
        toast.success(response.detail, { id: "otp-success" });
        reset();
        navigate("/reset-password", {
          state: { verification_code: data.otp },
        });
      } else {
        toast.error("Verification failed. Please try again.", {
          id: "otp-error",
        });
      }
    } catch (error: unknown) {
      console.error("OTP verification error:", error);
      if (error instanceof AxiosError) {
        const errorMessage =
          error?.response?.data?.message ||
          error?.message ||
          "Something went wrong during OTP verification.";
        toast.error(errorMessage, { id: "otp-error" });
      } else {
        toast.error("Something went wrong.", { id: "otp-error" });
      }
    } finally {
      setIsVerifying(false);
    }
  };

  // Use lodash debounce directly with useRef to maintain stable reference
  const debouncedSubmitRef = useRef(
    debounce((data: CodeData) => submitOTP(data), 300, {
      leading: true,
      trailing: false,
    })
  );

  const onSubmit = (data: CodeData) => {
    if (!isVerifying) {
      debouncedSubmitRef.current(data);
    }
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      debouncedSubmitRef.current.cancel();
    };
  }, []);

  const handleResend = async () => {
    if (resendState.cooldown) return;

    try {
      toast.dismiss();
      const response = await forgotPassword({ email });
      if (response && response.detail) {
        toast.success("Verification code resent!", { duration: 500 });
      } else {
        toast.error("Unexpected server response.", { duration: 500 });
      }

      setResendState({
        cooldown: true,
        secondsLeft: 60,
      });
    } catch (error: any) {
      toast.dismiss();
      console.error("Resend error:", error);
      toast.error(error.response?.data?.message || "Failed to resend code.", {
        duration: 500,
      });
    }
  };

  //  Countdown logic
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
    isVerifying, 
  };
};

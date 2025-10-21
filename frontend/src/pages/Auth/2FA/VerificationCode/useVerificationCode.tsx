import { login, twoFactorAuthentication } from "@/services/authService";
import { type CodeData, codeSchema } from "@/validators/auth-validator";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useNavigate, useLocation } from "react-router-dom";

export const useVerificationCode = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const { register, handleSubmit, formState } = useForm<CodeData>({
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

  const handleResend = async () => {
    if (resendState.cooldown) return;

    try {
      const payload = {
        email: location.state?.email,
        password: location.state?.password,
      };
      console.log(payload);

      const response = await login(payload);
      if (response) {
        toast.success(response.message);
      } else {
        toast.error("Unexpected server response. Please Try again.");
      }
      setResendState({ cooldown: true, secondsLeft: 60 });
    } catch (error: any) {
      console.error("Resend error:", error);
      toast.error(error.response?.data?.message || "Failed to resend code.");
    }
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

  const onSubmit = async (data: CodeData) => {
    const payload = {
      otp: data.otp,
      user_id: location.state?.userId,
    };

    try {
      const response = await twoFactorAuthentication(payload);
      if (response && response.token) {
        localStorage.setItem("authToken", response.token);
        toast.success("User Verifed Login Successfull.");
        navigate("/dashboard");
      } else {
        toast.error("Unexpected server response.");
      }
    } catch (error: any) {
      console.error("Login error:", error);
      toast.error(
        error.response?.data?.message ||
          "Invalid Code Login failed. Please try again."
      );
    }
  };
  return {
    register,
    handleSubmit,
    formState,
    handleResend,
    onSubmit,
    resendState,
  };
};

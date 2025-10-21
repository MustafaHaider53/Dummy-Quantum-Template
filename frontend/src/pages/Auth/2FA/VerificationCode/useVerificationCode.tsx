import { login, twoFactorAuthentication } from "@/services/authService";
import { type CodeData, codeSchema } from "@/validators/auth-validator";
import { zodResolver } from "@hookform/resolvers/zod";
import { AxiosError } from "axios";
import { useEffect, useState, useRef } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useNavigate, useLocation } from "react-router-dom";
import { debounce } from "lodash";

export const useVerificationCode = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isVerifying, setIsVerifying] = useState(false);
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

      const response = await login(payload);
      if (response) {
        toast.success(response.message, { id: "verifyCode-success" });
      } else {
        toast.error("Unexpected server response. Please Try again.", {
          id: "server-error",
        });
      }
      setResendState({ cooldown: true, secondsLeft: 60 });
    } catch (error: any) {
      console.error("Resend error:", error);
      if (error instanceof AxiosError) {
        toast.error(error.response?.data?.message || "Failed to resend code.", {
          id: "axios-error",
        });
      } else {
        toast.error("Something went wrong. Please try again.", {
          id: "something-went-wrong",
        });
      }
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

  const submitCode = async (data: CodeData) => {
    if (isVerifying) return;
    setIsVerifying(true);

    const payload = {
      otp: data.otp,
      user_id: location.state?.userId,
    };

    try {
      toast.dismiss(); // Clear existing toasts
      const response = await twoFactorAuthentication(payload);
      if (response && response.token) {
        localStorage.setItem("authToken", response.token);
        toast.success("User Verified Login Successful.", { id: "2fa-success" });
        navigate("/dashboard");
      } else {
        toast.error("Unexpected server response.", { id: "2fa-error" });
      }
    } catch (error: any) {
      console.error("Login error:", error);
      toast.error(
        error.response?.data?.message ||
          "Invalid Code Login failed. Please try again.",
        { id: "2fa-error" }
      );
    } finally {
      setIsVerifying(false);
    }
  };

  // Use lodash debounce with useRef
  const debouncedSubmitRef = useRef(
    debounce((data: CodeData) => submitCode(data), 300, {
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

import {
  forgotEmailSchema,
  type ForgotEmailData,
} from "@/validators/auth-validator";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { forgotPassword } from "@/services/authService";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { AxiosError } from "axios";

export const useForgotPassword = () => {
  const navigate = useNavigate();

  const { register, handleSubmit, formState, reset } = useForm<ForgotEmailData>(
    {
      resolver: zodResolver(forgotEmailSchema),
      mode: "onBlur",
      defaultValues: { email: "" },
    }
  );

  const onSubmit = async (data: ForgotEmailData) => {
    try {
      const payload = { email: data.email.toLowerCase() };
      const response = await forgotPassword(payload);
      if (response && response.detail) {
        toast.success(response.detail, { id: "forgot-password-success" });
        reset();
        navigate("/otp-verification", {
          state: { email: payload.email },
        });
      } else {
        toast.error("Unexpected response from server.", {
          id: "forgot-password-error",
        });
      }
    } catch (error: unknown) {
      if (error instanceof AxiosError) {
        console.error("Forgot password error:", error);
        const errorMessage =
          error.response?.data?.message ||
          error.message ||
          "Something went wrong.";
        toast.error(errorMessage, { id: "forgot-password-error" });
      } else {
        toast.error("Something went wrong.", { id: "forgot-password-error" });
      }
    }
  };

  return {
    onSubmit,
    register,
    handleSubmit,
    formState,
  };
};

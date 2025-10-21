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
    console.log("Submitted Email:", data.email);

    try {
      const response = await forgotPassword(data);

      if (response && response.detail) {
        toast.success(response.detail);
        reset();
        navigate("/otp-verification", {
          state: { email: data.email },
        });
      } else {
        toast.error("Unexpected response from server.");
      }
    } catch (error: unknown) {
      if (error instanceof AxiosError) {
        console.error("Forgot password error:", error);
        const errorMessage =
          error.response?.data?.message ||
          error.message ||
          "Something went wrong.";
        toast.error(errorMessage);
      } else {
        toast.error("Something went wrong.");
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

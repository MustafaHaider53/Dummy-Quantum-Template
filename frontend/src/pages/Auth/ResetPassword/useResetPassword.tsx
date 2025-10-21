import { resetpassword } from "@/services/authService";
import {
  type ForgotPasswordData,
  forgotPassword,
} from "@/validators/auth-validator";
import { zodResolver } from "@hookform/resolvers/zod";
import { AxiosError } from "axios";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useLocation, useNavigate } from "react-router-dom";

export const useResetPassword = () => {
  const location = useLocation();
  const verification_code = location.state?.verification_code;
  const navigate = useNavigate();
  const { register, handleSubmit, formState, reset } =
    useForm<ForgotPasswordData>({
      resolver: zodResolver(forgotPassword),
      defaultValues: {
        password: "",
        confirmPassword: "",
      },
    });

  const onSubmit = async (data: ForgotPasswordData) => {
    const { password } = data;
    const payload = {
      verification_code,
      password: password,
    };
    try {
      const response = await resetpassword(payload);
      if (response) {
        toast.success(response?.message || "Password reset successful!", {
          id: "reset-password-success",
        });
        reset();
        navigate("/login");
      } else {
        toast.error("Unexpected server response.", {
          id: "reset-password-error",
        });
      }
    } catch (error: unknown) {
      console.error("Password not Set:", error);
      if (error instanceof AxiosError) {
        toast.error(
          error.response?.data?.message || "Failed to reset Password.",
          { id: "reset-password-error" }
        );
      } else {
        toast.error("Something went wrong.", { id: "something-went-wrong" });
      }
    }
  };
  return { register, handleSubmit, formState, onSubmit };
};

import { login } from "@/services/authService";
import { loginSchema, type LoginData } from "@/validators/auth-validator";
import { zodResolver } from "@hookform/resolvers/zod";
import { AxiosError } from "axios";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

export const useLogin = () => {
  const navigate = useNavigate();

  const { register, handleSubmit, formState, reset } = useForm<LoginData>({
    resolver: zodResolver(loginSchema),
    mode: "onBlur",
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (data: LoginData) => {
    const payload = {
      ...data,
      email: data.email.toLowerCase(),
    };
    try {
      const response = await login(payload);
      if (response && response.message) {
        toast.success(response.message, { id: "login-success", duration: 500 });
        reset();
        navigate("/two-Factor-Authentication", {
          state: {
            email: payload.email,
            password: payload.password,
            userId: response.user_id,
          },
        });
      } else {
        toast.error("Invalid response from server.", {
          id: "login-error",
          duration: 500,
        });
      }
    } catch (error: unknown) {
      console.error("Login error:", error);
      if (error instanceof AxiosError) {
        toast.error(
          error.response?.data?.message || "Login failed. Please try again.",
          { id: "login-error", duration: 500 }
        );
      } else {
        toast.error("Something went wrong.", {
          id: "something went wrong",
          duration: 500,
        });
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

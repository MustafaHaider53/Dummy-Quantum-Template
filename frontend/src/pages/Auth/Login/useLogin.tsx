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
    try {
      const response = await login(data);
      if (response && response.message) {
        toast.success(response.message);
        reset();
        navigate("/two-Factor-Authentication", {
          state: {
            email: data.email,
            password: data.password,
            userId: response.user_id,
          },
        });
      } else {
        toast.error("Invalid response from server.");
      }
    } catch (error: unknown) {
      console.error("Login error:", error);
      if (error instanceof AxiosError) {
        toast.error(
          error.response?.data?.message || "Login failed. Please try again."
        );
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

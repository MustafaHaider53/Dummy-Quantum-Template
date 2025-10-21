import { login } from "@/services/authService";
import { loginSchema, type LoginData } from "@/validators/auth-validator";
import { zodResolver } from "@hookform/resolvers/zod";

import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

export const useLogin = () => {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState,
    reset,
  } = useForm<LoginData>({
    resolver: zodResolver(loginSchema),
    mode: "onBlur",
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (data: LoginData) => {
    console.log("Valid data:", data);
    try {
      const response = await login(data);
      console.log(response);
      reset();

      navigate("/dashboard");
    } catch (error) {}
  };

  return {
    onSubmit,
    register,
    handleSubmit,
    formState,    
  };
};

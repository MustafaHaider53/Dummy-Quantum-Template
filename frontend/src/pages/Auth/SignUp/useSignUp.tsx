import { signup } from "@/services/authService";
import { signUpSchema, type SignUpData } from "@/validators/auth-validator";
import { zodResolver } from "@hookform/resolvers/zod";
import { AxiosError } from "axios";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useLocation, useNavigate } from "react-router-dom";

export const useSignUp = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const token = searchParams.get("token");
  const { register, handleSubmit, formState, setValue, control, reset } =
    useForm<SignUpData>({
      resolver: zodResolver(signUpSchema),
      mode: "onBlur",
      defaultValues: {
        email: "",
        password: "",
        confirmPassword: "",
        phone: "",
        terms: false,
      },
    });

  const onSubmit = async (data: SignUpData) => {
    const payload = {
      email: data.email.toLowerCase(),
      password: data.password,
      phone_number: data.phone,
      first_name: null,
      last_name: null,
      ...(token ? { token } : {}),
    };
    console.log(payload);

    try {
      const response = await signup(payload);
      if (response) {
        toast.success(response.details, { id: "signup-success" });
        reset();
        navigate("/login");
      } else {
        toast.error("Invalid response from server.", { id: "Signup-error" });
      }
    } catch (error: unknown) {
      console.error("Login error:", error);
      if (error instanceof AxiosError) {
        toast.error(
          error.response?.data?.message || "Signup Failed Please try again.",
          { id: "Sigup-error" }
        );
      } else {
        toast.error("Something went wrong.", { id: "something went wrong" });
      }
    }
  };
  return { register, handleSubmit, formState, setValue, onSubmit, control };
};

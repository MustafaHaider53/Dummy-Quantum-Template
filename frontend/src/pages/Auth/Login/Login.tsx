import { InputField } from "@/components/InputField/InputField";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { loginSchema, type LoginData } from "@/validators/auth-validator";
import { zodResolver } from "@hookform/resolvers/zod";

export const Login: React.FC = () => {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<LoginData>({
    resolver: zodResolver(loginSchema),
    mode: "onBlur",
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = (data: LoginData) => {
    console.log("Valid data:", data);
    reset();
    navigate("/dashboard");
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="sm:scale-80 scale-75 sm:space-y-2 w-[360px] sm:w-[430px] shadow-lg p-12 bg-white rounded-lg flex flex-col items-center"
    >
      <h2 className="text-2xl text-center font-semibold text-secondaryBlack mb-3 sm:mb-7">
        Sign In to Your Account
      </h2>

      <InputField
        label="Email address"
        {...register("email")}
        placeholder="abc@gmail.com"
      />
      {errors.email && (
        <p className="text-red-500 text-xs w-full mt-[-6px] mb-2">
          {errors.email.message}
        </p>
      )}

      <InputField
        label="Password"
        {...register("password")}
        placeholder="********"
        showPasswordToggle
      />
      {errors.password && (
        <p className="text-red-500 text-xs w-full mt-[-6px] mb-2">
          {errors.password.message}
        </p>
      )}

      <div className="flex items-center justify-between space-x-2 text-black/60 w-full mb-5">
        <div className="gap-1 relative flex items-start">
          <Checkbox
            id="terms"
            className="relative top-0.5 data-[state=checked]:bg-primaryBrown data-[state=checked]:border-none cursor-pointer"
          />
          <label htmlFor="terms" className="text-sm ml-1">
            Remember me{" "}
          </label>
        </div>

        <Link
          to="/forgot-password"
          className="text-sm hover:text-black/80 duration-200"
        >
          Forgot password ?
        </Link>
      </div>

      <Button
        disabled={isSubmitting}
        className="w-full bg-primaryBrown py-6 rounded-xl cursor-pointer"
      >
        Sign In
      </Button>

      <p className="text-sm text-center text-black/60">
        Do not have an account?{" "}
        <Link
          to="/signup"
          className="underline text-primaryBrown font-semibold"
        >
          Sign Up
        </Link>
      </p>
    </form>
  );
};

import { InputField } from "@/components/InputField/InputField";
import { Button } from "@/components/ui/button";

import { Link } from "react-router-dom";
import { useLogin } from "./useLogin";
import { Checkbox } from "@/components/ui/checkbox";

export const Login: React.FC = () => {
  const { formState, handleSubmit, onSubmit, register } = useLogin();
  const { errors, isSubmitting } = formState;
  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="sm:space-y-2 w-[360px] md:w-[390px] lg:w-[420px] shadow-lg py-12 px-4 sm:px-8 bg-white dark:bg-lightBlack  rounded-lg flex flex-col items-center"
    >
      <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-center font-semibold text-secondaryBlack dark:text-white mb-3 sm:mb-7">
        Sign In to Your Account
      </h2>

      <InputField
        label="Email address"
        {...register("email")}
        placeholder="abc@gmail.com"
      />
      {errors.email && (
        <p className="text-red-500 text-xs w-full mt-[-14px] mb-2">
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
        <p className="text-red-500 text-xs w-full mt-[-14px] mb-2">
          {errors.password.message}
        </p>
      )}

      <div className="flex items-center justify-between space-x-2 text-dimSecondaryBlack dark:text-white w-full mb-5">
        <div className="gap-0.5  flex items-start select-none">
          <Checkbox
            id="terms"
            className="ml-1 my-auto data-[state=checked]:bg-primaryBrown dark:data-[state=checked]:bg-primaryBrown data-[state=checked]:border-none cursor-pointer size-4"
          />
          <label
            htmlFor="terms"
            className="text-xs sm:text-sm ml-1 cursor-pointer select-auto "
          >
            Remember me{" "}
          </label>
        </div>

        <Link
          to="/forgot-password"
          className=" hover:underline transition-all text-xs sm:text-sm hover:text-dimSecondaryBlack/80 dark:hover:text-white/80 duration-200 select-none"
        >
          Forgot password ?
        </Link>
      </div>

      <Button
        disabled={isSubmitting}
        className="w-full text-sm sm:text-base bg-primaryBrown hover:bg-primaryBrown/80 py-4 sm:py-6 rounded-xl cursor-pointer my-3   disabled:select-none "
      >
        Sign In
      </Button>

      <p className="text-xs sm:text-sm text-center text-dimSecondaryBlack dark:text-white select-none">
        Do not have an account?{" "}
        <Link
          to="/signup"
          className=" underline text-primaryBrown font-semibold hover:text-primaryBrown/90"
        >
          Sign Up
        </Link>
      </p>
    </form>
  );
};

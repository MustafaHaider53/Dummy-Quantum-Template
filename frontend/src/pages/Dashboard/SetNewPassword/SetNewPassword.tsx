import { InputField } from "@/components/InputField/InputField";
import { Button } from "@/components/ui/button";
import { useForm } from "react-hook-form";
import {
  setNewPassword,
  type SetNewPasswordData,
} from "@/validators/dashboard-validator";
import { zodResolver } from "@hookform/resolvers/zod";
import { CircleX } from "lucide-react";
import { useNavigate } from "react-router-dom";
export const SetNewPassword = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<SetNewPasswordData>({
    resolver: zodResolver(setNewPassword),
    mode: "onBlur",
    defaultValues: {
      currentpassword: "",
      password: "",
      confirmPassword: "",
    },
  });
  const navigate = useNavigate();
  const onSubmit = async (data: SetNewPasswordData) => {
    // Call API

    console.log("New password submitted:", data.password);
    reset();
  };
  return (
    <div className="fixed inset-0 z-50 bg-black/30 backdrop-blur-sm flex justify-center items-center">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="sm:scale-80 scale-75 w-[360px] sm:w-[430px] shadow-lg p-12 bg-white rounded-lg flex flex-col items-center relative"
      >
        <CircleX
          onClick={() => {
            navigate(-1);
          }}
          className="absolute right-5 top-5 text-primaryBrown w-8 h-8 cursor-pointer hover:text-primaryBrown/70"
        />
        <h2 className="text-xl sm:text-2xl text-center font-semibold text-secondaryBlack mb-2">
          Set New Password
        </h2>
        <p className="text-center text-xs text-black/60 mb-3 sm:mb-7">
          Update Your Password for Better Security.
        </p>

        <div className="flex flex-col space-y-4 w-full">
          <InputField
            label="Current Password"
            placeholder="********"
            {...register("currentpassword")}
            showPasswordToggle
          />
          <InputField
            label="New password"
            placeholder="********"
            {...register("password")}
            showPasswordToggle
          />
          {errors.password && (
            <p className="text-red-500 text-xs w-full mt-[-6px] mb-2">
              {errors.password.message}
            </p>
          )}
          <InputField
            label="Confirm password"
            placeholder="********"
            {...register("confirmPassword")}
            showPasswordToggle
          />
          {errors.confirmPassword && (
            <p className="text-red-500 text-xs w-full mt-[-6px] mb-2">
              {errors.confirmPassword.message}
            </p>
          )}
        </div>

        <div className="flex items-start relative justify-end space-x-2 text-black/60 w-full mb-7">
          <label className="text-xs ml-1">Both passwords should match.</label>
        </div>

        <Button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-primaryBrown py-6 rounded-xl cursor-pointer"
        >
          Continue
        </Button>
      </form>
    </div>
  );
};

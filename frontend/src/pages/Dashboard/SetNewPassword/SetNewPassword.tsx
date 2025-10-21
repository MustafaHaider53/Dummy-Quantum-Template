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
import { useUserProfile } from "@/hooks/useUserProfile";

export const SetNewPassword = () => {
  const { changePasswordService } = useUserProfile();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<SetNewPasswordData>({
    resolver: zodResolver(setNewPassword),
    mode: "onBlur",
    defaultValues: {
      old_password: "",
      password: "",
      confirm_password: "",
    },
  });
  const navigate = useNavigate();
  const onSubmit = async (data: SetNewPasswordData) => {
    changePasswordService(data);
    reset();
    navigate(-1);
  };
  return (
    <div className="fixed inset-0 z-50 bg-black/30 backdrop-blur-sm flex justify-center items-center">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="sm:space-y-2 w-[320px] md:w-[390px] lg:w-[490px] shadow-lg py-12 px-4 sm:px-8 bg-white dark:bg-lightBlack rounded-lg flex flex-col items-center relative"
      >
        <CircleX
          onClick={() => {
            navigate(-1);
          }}
          className="absolute right-5 top-5 text-primaryBrown w-6 h-6 sm:w-8 sm:h-8 cursor-pointer hover:text-primaryBrown/70 dark:text-white/50 dark:hover:text-white/40"
        />
        <h2 className="text-base sm:text-lg md:text-xl lg:text-2xl text-center font-semibold text-secondaryBlack dark:text-white mb-2">
          Set New Password
        </h2>
        <p className="text-center text-xs sm:text-sm text-dimSecondaryBlack dark:text-white mb-3 sm:mb-7">
          Update Your Password for Better Security.
        </p>

        <div className="flex flex-col md:space-y-1 w-full">
          <InputField
            label="Current Password"
            placeholder="********"
            {...register("old_password")}
            showPasswordToggle
          />
          {errors.old_password && (
            <p className="text-red-500 text-xs w-full mt-[-12px] mb-2">
              {errors.old_password.message}
            </p>
          )}
          <InputField
            label="New password"
            placeholder="********"
            {...register("password")}
            showPasswordToggle
          />
          {errors.password && (
            <p className="text-red-500 text-xs w-full mt-[-12px] mb-2">
              {errors.password.message}
            </p>
          )}
          <InputField
            label="Confirm password"
            placeholder="********"
            {...register("confirm_password")}
            showPasswordToggle
          />
          {errors.confirm_password && (
            <p className="text-red-500 text-xs w-full mt-[-12px] mb-2">
              {errors.confirm_password.message}
            </p>
          )}
        </div>

        <div className="flex items-start relative justify-end  text-dimSecondaryBlack dark:text-white w-full mb-7 select-none">
          <label className="text-xs sm:text-sm">
            Both passwords should match.
          </label>
        </div>

        <Button
          type="submit"
          disabled={isSubmitting}
          className="w-full text-sm sm:text-base bg-primaryBrown hover:bg-primaryBrown/80 py-4 sm:py-6 rounded-xl cursor-pointer my-3"
        >
          Continue
        </Button>
      </form>
    </div>
  );
};

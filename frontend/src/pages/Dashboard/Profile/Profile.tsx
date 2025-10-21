import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { SquarePen } from "lucide-react";
import { Outlet, useNavigate } from "react-router-dom";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { InputField } from "@/components/InputField/InputField";
import {
  profile,
  type ProfileData,
} from "../../../validators/dashboard-validator";

export const Profile = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ProfileData>({
    resolver: zodResolver(profile),
    mode: "onBlur",
    defaultValues: {
      username: "",
      email: "",
      password: "",
    },
  });

  // getting user data from API or context
  useEffect(() => {
    const user = {
      username: "johndohn",
      email: "abc@gmail.com",
      password: "password123",
    };
    reset(user); // sets default values
  }, [reset]);
  const navigate = useNavigate();

  const hanldeEditPassword = () => {
    navigate("/dashboard/profile-settings/set-password");
  };

  const onSubmit = (data: ProfileData) => {
    console.log("Updated Data:", data);
  };

  return (
    <div>
      {/* PROFILE SETTINGS FORM */}
      <div className="w-full p-4 rounded-lg bg-white shadow-md">
        <form onSubmit={handleSubmit(onSubmit)}>
          <h2 className="text-md font-semibold text-secondaryBlack">
            Profile Settings
          </h2>
          <p className="text-xs text-secondaryBlack/70 mb-6">
            Update Your Profile Here.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
            <div>
              <InputField
                label="Username"
                type="text"
                variant="primary"
                {...register("username")}
              />
              {errors.username && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.username.message}
                </p>
              )}
            </div>

            <div>
              <InputField
                label="Email"
                type="email"
                variant="primary"
                {...register("email")}
              />
              {errors.email && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.email.message}
                </p>
              )}
            </div>

            <div className="relative">
              <InputField
                label="Password"
                type="password"
                variant="primary"
                {...register("password")}
              />
              <SquarePen
                onClick={hanldeEditPassword}
                className="absolute right-3 top-8 h-6 w-6 text-primaryBrown cursor-pointer"
              />
              {errors.password && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.password.message}
                </p>
              )}
            </div>
          </div>

          <div className="flex justify-end space-x-4">
            <Button
              type="button"
              onClick={() => reset()}
              className="px-5 py-2 text-xs border border-secondaryBlack/10 rounded-md text-secondaryBlack/70 cursor-pointer bg-transparent hover:text-white hover:bg-secondaryBlack/70"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="px-5 py-2 text-xs bg-primaryBrown text-white rounded-md hover:bg-primaryBrown/80 cursor-pointer"
            >
              Update
            </Button>
          </div>
        </form>
      </div>

      {/* SUBSCRIPTION INFO SECTION */}
      <div className="bg-white w-full my-4 p-4 rounded-lg shadow-md">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-sm font-semibold text-secondaryBlack">
              Standard
            </h3>
            <p className="text-xs text-secondaryBlack/70">
              Lorem ipsum dolor sit amet, consect etur adipiscing elit.
            </p>
          </div>
          <Button className="px-4 cursor-pointer hover:bg-secondaryBlack/70 hover:text-white bg-transparent text-xs text-green-600 border-primaryBrown border">
            ● Active
          </Button>
        </div>
        <div className="border-b border-black/10 my-4"></div>

        <div className="flex justify-between items-center mt-6">
          <div>
            <p className="text-sm font-semibold text-secondaryBlack">
              Next Payment
            </p>
            <p className="text-xs text-secondaryBlack/70">28 March 2025</p>
          </div>
          <p className="text-sm font-medium text-secondaryBlack">
            $20.00<span className="text-xs">/Month</span>
          </p>
        </div>
      </div>
      <Outlet />
    </div>
  );
};

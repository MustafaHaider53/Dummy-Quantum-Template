import { SquarePen } from "lucide-react";
import { Outlet } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { InputField } from "@/components/InputField/InputField";

import { Label } from "@/components/ui/label";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import { useProfile } from "./useProfile";
export const Profile = () => {
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState,
    handleOnCancel,
    hanldeEditPassword,
    onSubmit,
    phone,
    setPhone,
    userProfile,
  } = useProfile();
  const { errors, isSubmitting } = formState;

  return (
    <div>
      {/* PROFILE SETTINGS FORM */}
      <div className="w-full p-4 rounded-lg bg-white shadow-md">
        <form onSubmit={handleSubmit(onSubmit)}>
          <h2 className="text-sm sm:text-base md:text-[20px] font-semibold text-secondaryBlack">
            Profile Settings
          </h2>
          <p className="text-xs sm:text-sm text-dimSecondaryBlack mb-6">
            Update Your Profile Here.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-2 mb-4">
            <div className="flex  gap-2">
              <InputField
                label="First name"
                type="text"
                variant="primary"
                {...register("first_name")}
              />
              {errors.first_name && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.first_name.message}
                </p>
              )}
              <InputField
                label="Last name"
                type="text"
                variant="primary"
                {...register("last_name")}
              />
              {errors.last_name && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.last_name.message}
                </p>
              )}
            </div>

            <div>
              <InputField
                label="Email"
                disabled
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
            <div className="w-full">
              <Label className="text-xs sm:text-base font-normal text-label ">
                Phone number
              </Label>
              <div className="flex gap-2 my-1">
                <PhoneInput
                  country={"us"}
                  searchClass="true"
                  value={phone}
                  onChange={(value) => {
                    const formattedValue = value.startsWith("+")
                      ? value
                      : `+${value}`;
                    setPhone(formattedValue); // Set local state
                    setValue("phone_number", formattedValue, {
                      shouldValidate: true,
                    }); // Set RHF form value
                  }}
                  inputStyle={{
                    width: "100%",
                    height: "45px",
                    fontSize: "14px",
                    borderRadius: "0.6rem",
                    border: "1px solid #ccc",
                    paddingLeft: "48px",
                  }}
                />
              </div>
              {errors.phone_number && (
                <p className="text-red-500 text-xs w-full mt-[-2px] mb-1">
                  {errors.phone_number.message}
                </p>
              )}
            </div>

            <div className="relative">
              <InputField
                disabled
                label="Password"
                placeholder="************"
                type="password"
                variant="primary"
              />
              <SquarePen
                onClick={hanldeEditPassword}
                className="absolute right-3 top-1/2  -translate-y-1 w-4 h-4 sm:h-6 sm:w-6 text-primaryBrown cursor-pointer hover:text-primaryBrown/80"
              />
            </div>
          </div>

          <div className="flex justify-end space-x-4">
            <Button
              type="button"
              onClick={handleOnCancel}
              className="px-6  py-3 text-sm sm:text-base   rounded-md text-primaryBrown cursor-pointer bg-transparent hover:text-white hover:bg-primaryBrown/80 border-1 border-primaryBrown"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isSubmitting}
              className="px-6 py-3 text-sm sm:text-base bg-primaryBrown text-white rounded-md hover:bg-primaryBrown/80 cursor-pointer"
            >
              Update
            </Button>
          </div>
        </form>
      </div>

      {/* SUBSCRIPTION INFO SECTION */}
      <div className="bg-white w-full my-4 p-4 rounded-lg shadow-md">
        <div className="flex justify-between items-center">
          <div>
            <h3 className="text-sm sm:text-base font-semibold text-secondaryBlack">
              Standard
            </h3>
            <p className="text-xs sm:text-sm text-dimSecondaryBlack">
              Lorem ipsum dolor sit amet, consect etur adipiscing elit.
            </p>
          </div>
          <Button
            className={`px-6 cursor-pointer hover:bg-transparent  bg-transparent text-xs  border-primaryBrown border mx-3 ${
              userProfile?.active ? "text-green-600" : "text-dimSecondaryBlack"
            }`}
          >
            {userProfile?.active ? "● Active" : "Inactive"}
          </Button>
        </div>
        <div className="border-b border-black/10 my-4"></div>

        <div className="flex justify-between items-center mt-6">
          <div>
            <p className="text-sm sm:text-base font-semibold text-secondaryBlack">
              Next Payment
            </p>
            <p className="text-xs sm:text-sm text-dimSecondaryBlack">
              28 March 2025
            </p>
          </div>
          <p className="text-sm sm:text-base font-medium text-dimSecondaryBlack">
            $20.00<span className="text-sm sm:text-base">/Month</span>
          </p>
        </div>
      </div>
      <Outlet />
    </div>
  );
};

import { SquarePen } from "lucide-react";
import { Outlet } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { InputField } from "@/components/InputField/InputField";
import { Label } from "@/components/ui/label";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import { useProfile } from "./useProfile";
import {
  formatCentsToDollars,
  getSubscriptionDate,
  getSubscriptionStatus,
} from "@/utils/helperfunctions";
import { DialogBox } from "@/components/Dialog/Dialog";
import { SetNewPassword } from "../../../modals/SetNewPassword/SetNewPassword";
import Skeleton from "react-loading-skeleton";
import { SkeletonCard } from "@/components/SkeletonCard/SkeletonCard";

export const Profile = () => {
  const {
    register,
    handleSubmit,
    setValue,
    formState,
    handleOnCancel,
    hanldeEditPassword,
    onSubmit,
    phone,
    setPhone,
    userProfile,
    subscription,
    handleCancelSubscription,
    theme,
    editModal,
    setEditModal,
  } = useProfile();
  const { errors, isSubmitting } = formState;

  return subscription ? (
    <div>
      {/* PROFILE SETTINGS FORM */}
      <div className="w-full p-4 rounded-lg bg-white dark:bg-lightBlack ">
        <form onSubmit={handleSubmit(onSubmit)}>
          <h2 className="text-sm sm:text-base md:text-[20px] font-semibold text-secondaryBlack dark:text-white">
            Profile Settings
          </h2>
          <p className="text-xs sm:text-sm text-dimSecondaryBlack mb-6">
            Update Your Profile Here.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-2 mb-4">
            <div className="flex  gap-2">
              <div className="flex flex-col">
                <InputField
                  label="First name"
                  type="text"
                  variant="primary"
                  {...register("first_name")}
                />
                {errors.first_name && (
                  <p className="text-red-500 text-xs -mt-1">
                    {errors.first_name.message}
                  </p>
                )}
              </div>
              <div className="flex flex-col">
                <InputField
                  label="Last name"
                  type="text"
                  variant="primary"
                  {...register("last_name")}
                />
                {errors.last_name && (
                  <p className="text-red-500 text-xs -mt-1">
                    {errors.last_name.message}
                  </p>
                )}
              </div>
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
              <Label className="text-xs sm:text-base font-normal text-label dark:text-white ">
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
                    setPhone(formattedValue);
                    setValue("phone_number", formattedValue, {
                      shouldValidate: true,
                    });
                  }}
                  containerClass="w-full rounded-lg border h-12  dark:bg-lightBlack"
                  inputClass="!w-full !h-full !text-sm sm:!text-base !pl-12 !rounded-lg dark:!bg-transparent dark:text-white"
                  buttonClass="!border-none !bg-transparent hover:!bg-transparent focus:!bg-transparent dark:!bg-transparent dark:hover:!bg-transparent dark:focus:!bg-transparent !rounded-lg"
                />
              </div>
              {errors.phone_number && (
                <p className="text-red-500 text-xs w-full mt-1 mb-1">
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
            <DialogBox
              isOpen={editModal}
              title={"Set New Password"}
              description="Update Your Password for Better Security."
              showCloseButton={true}
              toggleButton={() => {
                setEditModal(false);
              }}
            >
              <SetNewPassword
                toggleButton={() => {
                  setEditModal(false);
                }}
              />
            </DialogBox>
          </div>

          <div className="flex justify-end space-x-4">
            <Button
              type="button"
              onClick={handleOnCancel}
              className="py-4 px-7 sm:px-[43px]  sm:py-[26.5px] text-sm sm:text-base   rounded-md text-primaryBrown cursor-pointer bg-transparent hover:text-white hover:bg-primaryBrown/10 border-1 border-primaryBrown dark:border-white  dark:text-white "
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isSubmitting}
              className="py-4 px-7 sm:px-[42.5px]  sm:py-[27px] text-sm sm:text-base bg-primaryBrown text-white rounded-md hover:bg-primaryBrown/80 cursor-pointer"
            >
              Update
            </Button>
          </div>
        </form>
      </div>

      {/* SUBSCRIPTION INFO SECTION */}
      <div className="bg-white dark:bg-lightBlack w-full my-4 p-4 rounded-lg ">
        <div className="flex justify-between items-center">
          <div>
            <h3 className="text-sm sm:text-base font-semibold text-secondaryBlack dark:text-white">
              Standard
            </h3>
            <p className="text-xs sm:text-sm text-dimSecondaryBlack dark:text-white">
              Lorem ipsum dolor sit amet, consect etur adipiscing elit.
            </p>
          </div>
          <Button
            className={`px-6 cursor-pointer hover:bg-transparent  bg-transparent text-xs  border-primaryBrown border mx-3 dark:border-white ${
              userProfile?.active ? "text-green-600" : "text-dimSecondaryBlack"
            }`}
          >
            {userProfile?.active ? "● Active" : "Inactive"}
          </Button>
        </div>
        <div className="border-b border-black/10 my-4 dark:border-white"></div>
        {!subscription ? (
          <div className="flex justify-between items-center mt-6 animate-pulse">
            <div>
              <Skeleton
                className="h-4 w-32 mb-2"
                baseColor={theme === "dark" ? "#374151" : "#E5E7EB"}
                highlightColor={theme === "dark" ? "#4B5563" : "#F3F4F6"}
              />
              <Skeleton
                className="h-3 w-24"
                baseColor={theme === "dark" ? "#374151" : "#E5E7EB"}
                highlightColor={theme === "dark" ? "#4B5563" : "#F3F4F6"}
              />
            </div>
            <div className="text-end">
              <Skeleton
                className="h-4 w-16 mb-2 ml-auto"
                baseColor={theme === "dark" ? "#374151" : "#E5E7EB"}
                highlightColor={theme === "dark" ? "#4B5563" : "#F3F4F6"}
              />
              <Skeleton
                className="h-8 w-36 rounded-md"
                baseColor={theme === "dark" ? "#374151" : "#E5E7EB"}
                highlightColor={theme === "dark" ? "#4B5563" : "#F3F4F6"}
              />
            </div>
          </div>
        ) : (
          <div className="flex justify-between items-center mt-6">
            {subscription.message ? (
              <p className="text-xs sm:text-sm text-dimSecondaryBlack dark:text-white">
                Please Buy a subscription first.
              </p>
            ) : (
              <>
                <div>
                  <p className="text-sm sm:text-base font-semibold text-secondaryBlack dark:text-white">
                    {getSubscriptionStatus(subscription, userProfile) ===
                    "inTrial"
                      ? "Trial ends on"
                      : getSubscriptionStatus(subscription, userProfile) ===
                        "active"
                      ? "Next payment on"
                      : getSubscriptionStatus(subscription, userProfile) ===
                        "cancelRequested"
                      ? "Plan ends on"
                      : ""}
                  </p>
                  <p className="text-xs sm:text-sm text-dimSecondaryBlack dark:text-white">
                    {getSubscriptionDate(subscription)}
                  </p>
                </div>

                <p className="text-sm sm:text-base font-medium text-dimSecondaryBlack dark:text-white text-end">
                  {formatCentsToDollars(subscription.items.data[0].plan.amount)}
                  <span className="text-sm sm:text-base">
                    /
                    {subscription.items.data[0].plan.interval === "month"
                      ? "Month"
                      : "Year"}
                  </span>
                  <div className="mt-1">
                    <Button
                      onClick={handleCancelSubscription}
                      className="text-sm sm:text-base bg-primaryBrown text-white rounded-md hover:bg-primaryBrown/80 cursor-pointer"
                      disabled={
                        getSubscriptionStatus(subscription, userProfile) ===
                        "cancelRequested"
                      }
                    >
                      {getSubscriptionStatus(subscription, userProfile) ===
                      "active"
                        ? "Cancel Subscription"
                        : getSubscriptionStatus(subscription, userProfile) ===
                          "none"
                        ? "Visit Subscriptions"
                        : getSubscriptionStatus(subscription, userProfile) ===
                          "inTrial"
                        ? "Cancel Trial"
                        : "Requested Successfully"}
                    </Button>
                  </div>
                </p>
              </>
            )}
          </div>
        )}
      </div>
      <Outlet />
    </div>
  ) : (
    <div className="flex flex-col gap-2">
      <SkeletonCard />
      <SkeletonCard />
    </div>
  );
};

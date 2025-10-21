import { Outlet } from "react-router-dom";

export const Subscription = () => {
  return (
    <div className="p-6 bg-white dark:bg-lightBlack min-h-screen rounded-md space-y-10">
      <div className="flex flex-col justify-start sm:items-center items-start w-full">
        <h2 className="text-xl sm:text-2xl font-semibold text-secondaryBlack dark:text-white">
          Clear and Fair Prices for Everyone.
        </h2>
        <p className="text-xs sm:text-sm text-dimSecondaryBlack dark:text-white/80">
          Choose a plan that works best for you
        </p>
      </div>
      <Outlet />
    </div>
  );
};

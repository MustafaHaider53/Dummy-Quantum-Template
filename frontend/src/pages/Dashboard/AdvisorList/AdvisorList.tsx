import React from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { advisors } from "@/constants/AdvisorList/AdvisorList";
import { CircleX } from "lucide-react";

export const AdvisorList: React.FC = () => {
  return (
    <div className="p-6 bg-white dark:bg-lightBlack rounded-md shadow-sm">
      <div className="flex flex-col items-start justify-start mb-6 ">
        <h2 className="text-base sm:text-[20px] font-semibold text-secondaryBlack dark:text-white">
          Partner Access
        </h2>
        <p className="text-xs sm:text-sm text-dimSecondaryBlack dark:text-white">
          Here You Can Manage Access To Your Portal.
        </p>
      </div>
      {/* partner access  */}
      <div className="space-y-4">
        {advisors
          .filter((advisor) => advisor.permissions?.edit)
          .map((partner, index) => (
            <div
              key={index}
              className="flex flex-col sm:flex-row  items-start justify-between border border-gray-200 dark:border-none dark:bg-upperBlack rounded-md px-4 py-3 hover:scale-102 transition-all duration-500 flex-wrap "
            >
              <div className="flex items-center space-x-4 flex-wrap">
                <Avatar className="rounded-full w-12 h-12 overflow-hidden">
                  <AvatarImage src={partner.image} />
                  <AvatarFallback>{partner.name[0]}</AvatarFallback>
                </Avatar>
                <div className="flex-wrap">
                  <p className="text-sm sm:text-base font-semibold text-secondaryBlack dark:text-white">
                    {partner.name}
                  </p>
                  <p className="text-xs sm:text-sm text-dimSecondaryBlack dark:text-white">
                    {partner.email}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-end w-full sm:w-auto sm:space-x-2 my-1 sm:my-auto ">
                <div className="bg-primaryBrown text-white px-4 py-2 select-none rounded-md text-xs sm:text-sm mx-2">
                  {partner.permissions.edit ? "Edit" : "View Only"}
                </div>
                <Button
                  variant="outline"
                  className="text-disabledBrown cursor-pointer hover:text-disabledBrown/80 dark:border-none dark:bg-transparent dark:hover:bg-transparent dark:text-disabledBrown/80"
                >
                  <CircleX className="w-6 sm:w-12" />
                </Button>
              </div>
            </div>
          ))}
      </div>
      <hr className="my-4" />
      <div className="flex flex-col items-start justify-start mb-6 ">
        <h2 className="text-base sm:text-[20px] font-semibold text-secondaryBlack dark:text-white">
          Advisors Access
        </h2>
        <p className="text-xs sm:text-sm text-dimSecondaryBlack dark:text-white">
          Here You Can Manage Access To Your Portal.
        </p>
      </div>
      <div className="space-y-4">
        {advisors
          .filter((advisor) => advisor.permissions?.edit === false)
          .map((advisor, index) => (
            <div
              key={index}
              className="flex flex-col sm:flex-row  items-start justify-between border border-gray-200 dark:border-none dark:bg-upperBlack rounded-md px-2 sm:px-4 py-1 sm:py-3 hover:scale-102 transition-all duration-500 flex-wrap "
            >
              <div className="flex items-center space-x-4 flex-wrap">
                <Avatar className="rounded-full w-12 h-12 overflow-hidden">
                  <AvatarImage src={advisor.image} />
                  <AvatarFallback>{advisor.name[0]}</AvatarFallback>
                </Avatar>
                <div className="flex-wrap">
                  <p className="text-sm sm:text-base font-semibold text-secondaryBlack dark:text-white">
                    {advisor.name}
                  </p>
                  <p className="text-xs sm:text-sm text-dimSecondaryBlack dark:text-white">
                    {advisor.email}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-end s w-full sm:w-auto sm:space-x-2 my-1 sm:my-auto ">
                <div className="bg-disabledBrown dark:bg-white/20 text-white  select-none px-3 py-2 rounded-md text-xs sm:text-sm mx-2 ">
                  {advisor.permissions.edit ? "Edit" : "View Only"}
                </div>
                <Button
                  variant="outline"
                  className="text-disabledBrown cursor-pointer hover:text-disabledBrown/80 dark:bg-transparent  dark:border-none dark:hover:bg-transparent "
                >
                  <CircleX className="w-6 sm:w-12" />
                </Button>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
};

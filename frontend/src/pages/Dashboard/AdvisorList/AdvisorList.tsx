import React from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MoreVertical } from "lucide-react";
import { advisors } from "@/constants/AdvisorList/AdvisorList";

export const AdvisorList: React.FC = () => {
  return (
    <div className="p-6 bg-white rounded-md shadow-sm">
      <div className="flex items-center justify-between mb-6 flex-wrap">
        <div>
          <h2 className="text-xl font-semibold text-secondaryBlack">
            Advisors
          </h2>
          <p className="text-xs text-gray-500">
            Here You Can Manage Access To Your Portal.
          </p>
        </div>
        <Button className="bg-primaryBrown hover:bg-primaryBrown/80  text-white rounded-md hover:text-white cursor-pointer my-2 sm:py-0">
          +Add New Advisor
        </Button>
      </div>

      <div className="space-y-4">
        {advisors.map((advisor, index) => (
          <div
            key={index}
            className="flex flex-col sm:flex-row  items-start justify-between border border-gray-200 rounded-md px-4 py-3 hover:scale-105 transition-all duration-500 flex-wrap "
          >
            <div className="flex items-center space-x-4 flex-wrap">
              <Avatar className="rounded-full w-12 h-12 overflow-hidden">
                <AvatarImage src={advisor.image} />
                <AvatarFallback>{advisor.name[0]}</AvatarFallback>
              </Avatar>
              <div className="flex-wrap">
                <p className="text-sm sm:text-lg font-semibold text-gray-800">{advisor.name}</p>
                <p className="text-xs sm:text-sm text-gray-500">{advisor.email}</p>
              </div>
            </div>

            <div className="flex items-center sm:space-x-2 ">
              <Button
                variant="outline"
                className="bg-primaryBrown text-white hover:bg-primaryBrown/80 cursor-pointer scale-80 sm:scale-100"
              >
                Edit
              </Button>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="cursor-pointer scale-80 sm:scale-80"
                  >
                    <MoreVertical className="w-5 h-5 text-gray-500" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48">
                  <DropdownMenuCheckboxItem checked={advisor.permissions.edit}>
                    Can Edit
                  </DropdownMenuCheckboxItem>
                  <DropdownMenuCheckboxItem checked={advisor.permissions.view}>
                    Can View
                  </DropdownMenuCheckboxItem>
                  <DropdownMenuCheckboxItem
                    checked={advisor.permissions.remove}
                  >
                    Remove
                  </DropdownMenuCheckboxItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

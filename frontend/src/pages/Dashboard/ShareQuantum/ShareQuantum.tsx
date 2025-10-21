import { useNavigate } from "react-router-dom";
import { CircleX } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { InputField } from "@/components/InputField/InputField";

export const ShareQuantum = () => {
  const navigate = useNavigate();

  return (
    <div className="fixed inset-0 z-50 bg-black/30 backdrop-blur-sm flex justify-center items-center">
      <form className="w-[360px] sm:w-[430px] bg-white rounded-xl p-6 sm:p-8 shadow-lg space-y-5 relative">
        {/* Close Button */}
        <CircleX
          onClick={() => {
            navigate(-1);
          }}
          className="absolute right-5 top-5 text-primaryBrown w-8 h-8 cursor-pointer hover:text-primaryBrown/70"
        />

        {/* Heading */}
        <div className="text-center space-y-1">
          <h2 className="text-xl sm:text-2xl font-semibold text-secondaryBlack">
            Share Quantum
          </h2>
          <p className="text-xs text-black/60">
            Share You Portal To Advisor Or Partner.
          </p>
        </div>

        {/* Email Address */}
        <InputField
          label="Email Address"
          type="Email"
          placeholder="Enter the email"
          className="text-sm text-black"
        />

        {/* Share To */}
        <div className="space-y-2 text-black/70">
          <Label className="text-xs font-medium">Share to</Label>
          <RadioGroup
            defaultValue="advisor"
            className="flex items-center gap-6 mt-1"
          >
            <div className="flex items-center space-x-2">
              <RadioGroupItem
                value="advisor"
                id="advisor"
                className="border-primaryBrown cursor-pointer "
              />
              <Label htmlFor="advisor" className="text-black/70 text-xs">
                Advisor
              </Label>
            </div>
            <div className="flex items-center space-x-2 ">
              <RadioGroupItem
                value="partner"
                id="partner"
                className="border-primaryBrown cursor-pointer"
              />
              <Label htmlFor="partner" className="text-black/70 text-xs">
                Partner
              </Label>
            </div>
          </RadioGroup>
        </div>

        {/* Select Role */}
        <div className="space-y-1 w-full">
          <Label className="text-xs font-medium text-black/70">
            Select Role
          </Label>
          <Select>
            <SelectTrigger className="w-full h-12 rounded-lg border cursor-pointer">
              <SelectValue placeholder="Edit" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem className="cursor-pointer" value="edit">
                Edit
              </SelectItem>
              <SelectItem className="cursor-pointer" value="view">
                View
              </SelectItem>
              <SelectItem className="cursor-pointer" value="admin">
                Admin
              </SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Buttons */}
        <div className="flex justify-between gap-4 mt-4">
          <Button
            variant="outline"
            className="w-1/2 border-primaryBrown text-primaryBrown hover:bg-primaryBrown hover:text-white cursor-pointer py-5"
            type="button"
            onClick={() => navigate(-1)}
          >
            Cancel
          </Button>
          <Button
            className="w-1/2 bg-primaryBrown hover:bg-primaryBrown/80 cursor-pointer py-5"
            type="submit"
          >
            Send Invite
          </Button>
        </div>
      </form>
    </div>
  );
};

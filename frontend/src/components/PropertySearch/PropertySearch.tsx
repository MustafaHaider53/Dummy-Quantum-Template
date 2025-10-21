import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { InputField } from "../InputField/InputField";

export const PropertySearch = () => {
  return (
    <div className="bg-white dark:bg-lightBlack p-6 rounded-lg shadow-sm w-full">
      <h2 className="text-md text-secondaryBlack dark:text-white font-semibold mb-4">
        Property Search
      </h2>

      {/* Inputs Row */}
      <div className="flex flex-col justify-center md:flex-row gap-4 mb-4 w-full">
        {/* Address Input */}
        <div className="w-full md:w-1/2">
          <InputField
            placeholder="123 Investment St, Sydney NSW 2000"
            label="Property Address"
            className="w-full text-black text-sm dark:text dark:bg-transparent dark:text-white dark:placeholder:text-white"
          />
        </div>

        {/* Select Dropdown */}
        <div className="w-full md:w-1/2">
          <label className="text-xs sm:text-base  text-label dark:text-white block ">
            Analysis Type
          </label>
          <Select>
            <SelectTrigger className="w-full py-5.5 cursor-pointer dark:text-white dark:bg-transparent dark:hover:bg-upperBlack">
              <SelectValue placeholder="Standard CMA" />
            </SelectTrigger>
            <SelectContent className="dark:bg-lightBlack">
              <SelectItem
                className="cursor-pointer dark:text-white  dark:hover:bg-upperBlack dark:focus:bg-upperBlack"
                value="standard"
              >
                Standard CMA
              </SelectItem>
              <SelectItem
                className="cursor-pointer dark:text-white dark:hover:bg-upperBlack
              "
                value="detailed"
              >
                Detailed CMA
              </SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Buttons Row */}
      <div className="flex justify-end gap-2 flex-wrap">
        <Button
          variant="outline"
          className="px-10 hover:bg-primaryBrown hover:text-white text-secondaryBlack dark:bg-lightBlack dark:text-white cursor-pointer text-sm sm:text-base font-medium"
        >
          Clear
        </Button>
        <Button className="bg-primaryBrown hover:bg-primaryBrown/80 cursor-pointer text-sm sm:textbase">
          Analyze Property
        </Button>
      </div>
    </div>
  );
};

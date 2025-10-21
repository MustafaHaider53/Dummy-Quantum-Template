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
    <div className="bg-white p-6 rounded-lg shadow-sm w-full">
      <h2 className="text-md text-secondaryBlack font-semibold mb-4">Property Search</h2>

      {/* Inputs Row */}
      <div className="flex flex-col justify-center md:flex-row gap-4 mb-4 w-full">
        {/* Address Input */}
        <div className="w-full md:w-1/2">
          <InputField
            placeholder="123 Investment St, Sydney NSW 2000"
            label="Property Address"
            className="w-full text-black text-sm"
          />
        </div>

        {/* Select Dropdown */}
        <div className="w-full md:w-1/2">
          <label className="text-xs font-semibold text-black/50 block mb-1">
            Analysis Type
          </label>
          <Select>
            <SelectTrigger className="w-full py-5.5 cursor-pointer">
              <SelectValue placeholder="Standard CMA" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem className="cursor-pointer" value="standard">Standard CMA</SelectItem>
              <SelectItem  className="cursor-pointer" value="detailed">Detailed CMA</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Buttons Row */}
      <div className="flex justify-end gap-2">
        <Button
          variant="outline"
          className="px-10 hover:bg-primaryBrown hover:text-white text-black/50 cursor-pointer"
        >
          Clear
        </Button>
        <Button className="bg-primaryBrown hover:bg-primaryBrown/80 cursor-pointer">
          Analyze Property
        </Button>
      </div>
    </div>
  );
};

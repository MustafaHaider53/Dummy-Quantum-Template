import { InputField } from "@/components/InputField/InputField";
import { Button } from "@/components/ui/button";
import { CircleX } from "lucide-react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@radix-ui/react-label";

interface GenerateSnapshotReportType {
  snapshotName: string;
  Property: string;
}

export const GenerateSnapshotReport = () => {
  const navigate = useNavigate();
  const {
    handleSubmit,
    formState: { isSubmitting },
    reset,
  } = useForm<GenerateSnapshotReportType>({
    defaultValues: {
      snapshotName: "",
      Property: "",
    },
  });
  const onSubmit = async (data: any) => {
    // Call API

    console.log("New password submitted:", data.password);
    reset();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/30 backdrop-blur-sm flex justify-center items-center">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="sm:space-y-2 w-[300px] md:w-[390px] lg:w-[490px] shadow-lg py-12 px-4 sm:px-8 bg-white rounded-lg flex flex-col items-center relative"
      >
        <CircleX
          onClick={() => {
            navigate(-1);
          }}
          className="absolute right-2 top-2 sm:right-3 sm:top-3 text-primaryBrown w-6 h-6 sm:w-8 sm:h-8 cursor-pointer hover:text-primaryBrown/70"
        />
        <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-center font-semibold text-secondaryBlack mb-3 sm:mb-7">
          Generate Snapshot Report
        </h2>

        <div className="flex flex-col space-y-1 sm:space-y-2 w-full">
          <InputField
            label="Snapshot name"
            placeholder="Portfolio Report - Q1 2025"
            // {...register("currentpassword")}
          />
          <div className="flex flex-col w-full">
            <Label className="text-xs sm:text-base text-label mb-1">
              Property
            </Label>
            <Select>
              <SelectTrigger className="w-full text-xs sm:text-base py-3 sm:py-6 rounded-lg cursor-pointer">
                <SelectValue placeholder="123 Investment Property" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectLabel>Properties</SelectLabel>
                  <SelectItem className="text-xs sm:text-base cursor-pointer" value="Property1">
                    123 Investment Property
                  </SelectItem>
                  <SelectItem className="text-xs sm:text-base cursor-pointer" value="Property2">
                    456 Rental Property
                  </SelectItem>
                  <SelectItem className="text-xs sm:text-base cursor-pointer" value="Property3">
                    789 Commercial Property
                  </SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 my-4 w-full">
          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full text-sm sm:text-base bg-primaryBrown hover:bg-primaryBrown/80 py-4 sm:py-6 rounded-xl cursor-pointer mt-3"
          >
            Generate Snapshot
          </Button>
        </div>
      </form>
    </div>
  );
};

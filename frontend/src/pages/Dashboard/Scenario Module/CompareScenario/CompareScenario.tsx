import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export const CompareScenario = () => {
  return (
    <>
      <header className="flex flex-col sm:flex-row justify-between sm:items-center mb-6 bg-white p-8 rounded-md">
        <div className="w-full flex justify-between">
          <h1 className="text-lg md:text-2xl font-semibold text-secondaryBlack dark:text-white">
            Compare Scenarios
          </h1>
          <div className="w-1/5">
            <Select>
              <SelectTrigger className="w-full my-1 py-3 sm:py-6 text-sm sm:text-base cursor-pointer rounded-lg bg-primaryBrown text-white placeholder:text-white dark:bg-lightBlack dark:hover:bg-upperBlack dark:text-white dark:placeholder:text-white">
                <SelectValue
                  className="text-white "
                  placeholder="Select Scenario"
                />
              </SelectTrigger>
              <SelectContent className="dark:bg-lightBlack">
                {["Base", "Premium"].map((item, index) => (
                  <SelectItem
                    key={index}
                    className="cursor-pointer text-sm sm:text-base text-primaryBrown focus:text-primaryBrown dark:text-white dark:focus:bg-upperBlack dark:hover:bg-upperBlack"
                    value={item}
                  >
                    {item}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </header>
    </>
  );
};

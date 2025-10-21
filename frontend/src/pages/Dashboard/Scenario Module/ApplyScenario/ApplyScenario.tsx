import { Button } from "@/components/ui/button";
import dashboardIcons from "@/assets/dashboard/dashboardIcons";
import { EquityPosition } from "@/components/EquityPosition/EquityPosition";
import { PassiveIncome } from "@/components/PassiveIncome/PassiveIncome";
import { BorrowingCapacity } from "@/components/BorrowingCapacity/BorrowingCapacity";
import { MonthlySavings } from "@/components/MonthlySavings/MonthlySavings";
import { Controller, useForm } from "react-hook-form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from "@/components/ui/select";
import { SelectValue } from "@radix-ui/react-select";
import {  useNavigate } from "react-router-dom";

const dummyData = [
  { year: 2018, value: 1500 },
  { year: 2019, value: 1800 },
  { year: 2020, value: 2200 },
  { year: 2021, value: 2400 },
  { year: 2022, value: 2800 },
  { year: 2023, value: 3000 },
];

export const ApplyScenario = () => {
  const navigate = useNavigate();
  const { control } = useForm({
    defaultValues: {
      scenario: "Base",
    },
  });

  return (
    <div className="min-h-screen">
      <header className="flex flex-col sm:flex-row justify-between sm:items-center mb-6 bg-white p-8 rounded-md">
        <div className="w-full">
          <h1 className="text-lg md:text-2xl font-semibold text-secondaryBlack dark:text-white">
            Select Scenario
          </h1>
          <div className="w-1/5">
            <Controller
              control={control}
              name="scenario"
              render={({ field }) => (
                <Select
                  onValueChange={field.onChange}
                  value={field.value}
                  defaultValue={field.value}
                >
                  <SelectTrigger className="w-full my-1 py-3 sm:py-6 text-sm sm:text-base cursor-pointer rounded-lg text-primaryBrown border-primaryBrown dark:bg-lightBlack dark:hover:bg-upperBlack dark:text-white">
                    <SelectValue placeholder="Select Scenario" />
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
              )}
            />
          </div>
        </div>
        <div className="gap-2 flex-wrap flex justify-end mt-4 sm:mt-0">
          <Button
          onClick={() => {
            navigate("compare-scenarios")
          }}
            variant="default"
            className="bg-white text-primaryBrown hover:text-primaryBrown cursor-pointer hover:bg-white/80 text-sm sm:text-base"
          >
            <dashboardIcons.Compare /> Compare
          </Button>
          <Button
            variant="default"
            className="bg-primaryBrown hover:text-white cursor-pointer hover:bg-primaryBrown/80  text-sm sm:text-base"
          >
            Select Properties <dashboardIcons.SelectDown />
          </Button>
          <Button
            onClick={() => {
              navigate("create-scenario");
            }}
            variant="default"
            className="bg-primaryBrown hover:text-white cursor-pointer hover:bg-primaryBrown/80  text-sm sm:text-base"
          >
            Add Scenario
          </Button>
        </div>
      </header>
      <div className="grid grid-cols-1  lg:grid-cols-2 gap-4">
        <div>
          <h3 className="text-gray-700 font-semibold mb-2">Equity Position</h3>
          <EquityPosition data={dummyData} />
        </div>
        <div>
          <h3 className="text-gray-700 font-semibold mb-2">Passive Income</h3>
          <PassiveIncome data={dummyData} />
        </div>
        <div>
          <h3 className="text-gray-700 font-semibold mb-2">
            Borrowing Capacity
          </h3>
          <BorrowingCapacity data={dummyData} />
        </div>
        <div>
          <h3 className="text-gray-700 font-semibold mb-2">Monthly Savings</h3>
          <MonthlySavings data={dummyData} />
        </div>
      </div>
    </div>
  );
};

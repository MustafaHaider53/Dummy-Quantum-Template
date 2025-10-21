import { Button } from "@/components/ui/button";
import { InputField } from "@/components/InputField/InputField";

export const ScenarioForm = () => {
  return (
    <div className="mx-auto sm:p-6">
      {/* Title Section */}
      <div className="flex flex-col sm:flex-row  sm:justify-between">
        <div className="mb-6">
          <h1 className="text-xl font-semibold">Scenario Builder</h1>
          <p className="text-gray-500 text-sm">
            Get accurate property valuations with AI-powered market analysis.
          </p>
        </div>

        {/* Scenario Name */}
        <div className="sm:mb-6 max-w-sm">
          <InputField label="" placeholder="Enter Scenario Name" />
        </div>
      </div>

      {/* Create Assumptions Box */}
      <div className="border rounded-xl p-2 sm:p-6 bg-white">
        <h2 className="text-lg font-semibold mb-6">Create Assumptions</h2>

        {/* Grid Layout for Fields */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <InputField label="Growth Rate" placeholder="5%" />
          <InputField label="Interest Rate" placeholder="6%" />
          <InputField label="Borrowing Capacity" placeholder="600%" />

          <InputField label="Savings placed in Offset" placeholder="100%" />
          <InputField label="Re-Finance on New Purchase" placeholder="2.5%" />
          <InputField label="Inflation" placeholder="92%" />

          <InputField label="Occupancy Rate" placeholder="4%" />
          <InputField label="Rental Yield" placeholder="5%" />
          <InputField label="Rental Increase PA" placeholder="6%" />

          <InputField label="Acquisition Costs" placeholder="6%" />
          <InputField label="Pay LMI on future Purchases" placeholder="NO" />
          <InputField label="Renovation Return" placeholder="200%" />

          <InputField label="BA Expenses" placeholder="0%" />
          <InputField label="New Loan Amount Rate" placeholder="80%" />
          <InputField label="Wage Growth" placeholder="2.5%" />

          <InputField label="Selling Costs" placeholder="3%" />
          <InputField label="CGT Rate" placeholder="45%" />
          <InputField label="CGT 1Y Discount" placeholder="50%" />

          <InputField label="Commercial Growth Rate" placeholder="4%" />
          <InputField label="Commercial Net Rental Yield" placeholder="7%" />
          <InputField label="Commercial Interest Rate" placeholder="7%" />

          <InputField label="Commercial New Loan Amount" placeholder="70%" />
          <InputField label="Commercial Property Management" placeholder="0%" />
          <InputField
            label="Super Contribution Cap Per-Person"
            placeholder="$27,500"
          />

          <InputField label="Super Savings Pool Growth Rate" placeholder="5%" />
          <InputField label="Super Interest Rate" placeholder="7%" />
          <InputField label="Super Transfer Age" placeholder="67" />

          <InputField label="Super CGT Rate" placeholder="15%" />
          <InputField label="Super CGT 1Y Discount" placeholder="33%" />
          <InputField
            label="Super savings placed in offset"
            placeholder="100%"
          />
        </div>

        {/* Footer Buttons */}
        <div className="flex flex-col md:flex-row md:justify-end gap-2 w-full mt-6">
          <Button
            variant="outline"
            className="w-full md:w-auto text-sm sm:text-base border-primaryBrown text-primaryBrown hover:bg-primaryBrown/10 py-4 sm:py-6 rounded-xl cursor-pointer hover:text-primaryBrown dark:text-white dark:bg-transparent "
          >
            Cancel
          </Button>
          <Button className="w-full md:w-auto text-sm sm:text-base bg-primaryBrown hover:bg-primaryBrown/80 py-4 sm:py-6 rounded-xl cursor-pointer text-white  ">
            Create
          </Button>
        </div>
      </div>
    </div>
  );
};

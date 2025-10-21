import { useForm } from "react-hook-form";
import { InputField } from "../InputField/InputField";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useEffect } from "react";
interface FormValues {
  [key: string]: any;
}

const fields = {
  propertyDetails: [
    { label: "Property Address", name: "propertyAddress" },
    { label: "Purchase Price", name: "purchasePrice" },
    { label: "Deposit Amount", name: "depositAmount" },
    { label: "Interest rate", name: "interestRate" },
    { label: "Annual Growth", name: "annualGrowth" },
    { label: "Vacancy Rate", name: "vacancyRate" },
  ],
  renovation: [
    { label: "Renovation Budget", name: "renovationBudget" },
    { label: "Uplift", name: "uplift" },
    { label: "Yield Adjustment", name: "yieldAdjustment" },
    { label: "Capital Growth Stretch", name: "capitalGrowthStretch" },
  ],
  financialDetails: [
    { label: "Purchase Price", name: "finPurchasePrice" },
    { label: "Current Value", name: "currentValue" },
    { label: "Deposit Amount", name: "finDepositAmount" },
    { label: "Loan Amount", name: "loanAmount" },
    { label: "Interest Rate (%)", name: "finInterestRate" },
    { label: "Loan Term (years)", name: "loanTerm" },
  ],
  rentalInformation: [
    { label: "Weekly Rent", name: "weeklyRent" },
    { label: "Rental Status", name: "rentalStatus", type: "select" },
    { label: "Lease Start Date", name: "leaseStartDate", type: "date" },
    { label: "Lease End Date", name: "leaseEndDate", type: "date" },
  ],
  expenses: [
    { label: "Council Rates (Annual)", name: "councilRates" },
    { label: "Water Rates (Annual)", name: "waterRates" },
    { label: "Insurance (Annual)", name: "insurance" },
    { label: "Property Management (%)", name: "propertyManagement" },
    { label: "Maintenance Reserve (Annual)", name: "maintenanceReserve" },
    { label: "Strata Fees (Annual)", name: "strataFees" },
  ],
};

interface PropertyFormProps {
  value: {};
  onChange: (data: any) => void;
}

export const PropertyForm: React.FC<PropertyFormProps> = ({
  value,
  onChange,
}) => {
  const { register, handleSubmit, reset, watch } = useForm<FormValues>({
    defaultValues: value,
  });

  // Update form when value prop changes (when switching properties)
  useEffect(() => {
    reset(value);
  }, [value, reset]);

  // Watch form changes and notify parent
  useEffect(() => {
    const subscription = watch((data) => {
      onChange(data);
    });
    return () => subscription.unsubscribe();
  }, [watch, onChange]);

  const renderSection = (
    title: string,
    sectionFields: { label: string; name: string; type?: string }[]
  ) => (
    <div className="border-b border-gray-200 pb-4 mb-4">
      <h2 className="text-md font-semibold text-secondaryBlack dark:text-white mb-2">
        {title}
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {sectionFields.map((field) => (
          <InputField
            key={field.name}
            label={field.label}
            type={field.type || "text"}
            {...register(field.name)}
          />
        ))}
      </div>
    </div>
  );

  const onSubmit = (data: FormValues) => {
    console.log(data);
  };

  return (
    <Card className="max-w-3xl mx-auto p-6 bg-white dark:bg-lightBlack dark:border-none">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {renderSection("Property Details", fields.propertyDetails)}
        {renderSection("Renovation & Uplift", fields.renovation)}
        {renderSection("Financial Details", fields.financialDetails)}
        {renderSection("Rental Information", fields.rentalInformation)}
        {renderSection("Expenses & Costs", fields.expenses)}

        <div className="flex justify-end gap-2">
          <Button
            type="button"
            variant="outline"
            className="cursor-pointer hover:bg-primaryBrown/80 hover:text-white dark:bg-lightBlack dark:text-white dark:border-white"
          >
            Cancel
          </Button>
          <Button
            type="submit"
            className="bg-primaryBrown cursor-pointer  hover:bg-primaryBrown/80"
          >
            Save
          </Button>
        </div>
      </form>
    </Card>
  );
};

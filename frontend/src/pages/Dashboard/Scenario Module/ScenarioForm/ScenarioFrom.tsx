import { Button } from "@/components/ui/button";
import { useScenarios } from "@/hooks/useScenarios";
import { InputField } from "@/components/InputField/InputField";
import { Label } from "@/components/ui/label";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router-dom";
import {
  scenarioSchema,
  type ScenarioData,
} from "@/validators/scenario-validator";

export const ScenarioForm = () => {
  const navigate = useNavigate();
  const { createScenario } = useScenarios();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ScenarioData>({
    resolver: zodResolver(scenarioSchema),
    defaultValues: {
      scenarioName: "",
      growthRate: "",
      interestRate: "",
      borrowingCapacity: "",
      savingsPlacedInOffset: "",
      reFinanceOnNewPurchase: "",
      inflation: "",
      occupancyRate: "",
      rentalYield: "",
      rentalIncreasePA: "",
      acquisitionCosts: "",
      payLMIOnFuturePurchases: "NO",
      renovationReturn: "",
      baExpenses: "",
      newLoanAmountRate: "",
      wageGrowth: "",
      sellingCosts: "",
      cgtRate: "",
      cgt1YDiscount: "",
      commercialGrowthRate: "",
      commercialNetRentalYield: "",
      commercialInterestRate: "",
      commercialNewLoanAmount: "",
      commercialPropertyManagement: "",
      superContributionCapPerPerson: "",
      superSavingsPoolGrowthRate: "",
      superInterestRate: "",
      superTransferAge: "",
      superCGTRate: "",
      superCGT1YDiscount: "",
      superSavingsPlacedInOffset: "",
    },
  });

  const onSubmit = async (data: ScenarioData) => {
    try {
      await createScenario(data);
      // Navigate back to apply scenario page
      // The ApplyScenario component will automatically fetch scenarios when it mounts
      navigate("/dashboard/apply-scenario");
    } catch (error) {
      console.error("Error creating scenario:", error);
    }
  };

  const onCancel = () => {
    reset();
    navigate(-1);
  };

  const fields: Array<{
    label: string;
    placeholder?: string;
    key: keyof ScenarioData;
    type?: string;
    options?: string[];
  }> = [
    { label: "Growth Rate", placeholder: "5%", key: "growthRate" },
    { label: "Interest Rate", placeholder: "6%", key: "interestRate" },
    {
      label: "Borrowing Capacity",
      placeholder: "600%",
      key: "borrowingCapacity",
    },
    {
      label: "Savings placed in Offset",
      placeholder: "100%",
      key: "savingsPlacedInOffset",
    },
    {
      label: "Re-Finance on New Purchase",
      placeholder: "2.5%",
      key: "reFinanceOnNewPurchase",
    },
    { label: "Inflation", placeholder: "92%", key: "inflation" },
    { label: "Occupancy Rate", placeholder: "4%", key: "occupancyRate" },
    { label: "Rental Yield", placeholder: "5%", key: "rentalYield" },
    { label: "Rental Increase PA", placeholder: "6%", key: "rentalIncreasePA" },
    { label: "Acquisition Costs", placeholder: "6%", key: "acquisitionCosts" },
    {
      label: "Pay LMI on future Purchases",
      placeholder: "NO",
      key: "payLMIOnFuturePurchases",
      type: "select",
      options: ["YES", "NO"],
    },
    {
      label: "Renovation Return",
      placeholder: "200%",
      key: "renovationReturn",
    },
    { label: "BA Expenses", placeholder: "0%", key: "baExpenses" },
    {
      label: "New Loan Amount Rate",
      placeholder: "80%",
      key: "newLoanAmountRate",
    },
    { label: "Wage Growth", placeholder: "2.5%", key: "wageGrowth" },
    { label: "Selling Costs", placeholder: "3%", key: "sellingCosts" },
    { label: "CGT Rate", placeholder: "45%", key: "cgtRate" },
    { label: "CGT 1Y Discount", placeholder: "50%", key: "cgt1YDiscount" },
    {
      label: "Commercial Growth Rate",
      placeholder: "4%",
      key: "commercialGrowthRate",
    },
    {
      label: "Commercial Net Rental Yield",
      placeholder: "7%",
      key: "commercialNetRentalYield",
    },
    {
      label: "Commercial Interest Rate",
      placeholder: "7%",
      key: "commercialInterestRate",
    },
    {
      label: "Commercial New Loan Amount",
      placeholder: "70%",
      key: "commercialNewLoanAmount",
    },
    {
      label: "Commercial Property Management",
      placeholder: "0%",
      key: "commercialPropertyManagement",
    },
    {
      label: "Super Contribution Cap Per-Person",
      placeholder: "$27,500",
      key: "superContributionCapPerPerson",
    },
    {
      label: "Super Savings Pool Growth Rate",
      placeholder: "5%",
      key: "superSavingsPoolGrowthRate",
    },
    {
      label: "Super Interest Rate",
      placeholder: "7%",
      key: "superInterestRate",
    },
    { label: "Super Transfer Age", placeholder: "67", key: "superTransferAge" },
    { label: "Super CGT Rate", placeholder: "15%", key: "superCGTRate" },
    {
      label: "Super CGT 1Y Discount",
      placeholder: "33%",
      key: "superCGT1YDiscount",
    },
    {
      label: "Super savings placed in offset",
      placeholder: "100%",
      key: "superSavingsPlacedInOffset",
    },
  ];

  const renderField = (field: {
    label: string;
    placeholder?: string;
    key: keyof ScenarioData;
    type?: string;
    options?: string[];
  }) => {
    const fieldError = errors[field.key];

    if (field.type === "select" && field.options) {
      return (
        <div className="w-full">
          <Label
            htmlFor={field.key}
            className="text-secondaryBlack dark:text-white text-sm sm:text-base mb-1"
          >
            {field.label}
          </Label>
          <select
            id={field.key}
            {...register(field.key)}
            defaultValue="NO"
            className={`block w-full rounded-xl border ${
              fieldError
                ? "border-red-500"
                : "border-gray-300 dark:border-white/30"
            } bg-white dark:bg-lightBlack dark:text-white text-sm sm:text-base p-3 focus:border-primaryBrown focus:ring focus:ring-primaryBrown/20`}
          >
            {field.options.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {fieldError && (
            <p className="text-red-500 text-sm mt-1">{fieldError.message}</p>
          )}
        </div>
      );
    }

    return (
      <>
        <InputField
          label={field.label}
          placeholder={field.placeholder}
          {...register(field.key)}
        />
        {fieldError && (
          <p className="text-red-500 text-sm mt-1">{fieldError.message}</p>
        )}
      </>
    );
  };

  return (
    <div className="mx-auto sm:p-6 bg-white dark:bg-lightBlack rounded-xl">
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="flex flex-col sm:flex-row sm:justify-between">
          <div className="mb-6">
            <h1 className="text-xl font-semibold text-secondaryBlack dark:text-white">
              Scenario Builder
            </h1>
            <p className="text-gray-500 dark:text-gray-300 text-sm">
              Get accurate property valuations with AI-powered market analysis.
            </p>
          </div>
          <div className="sm:mb-6 max-w-sm">
            <InputField
              label="Scenario Name"
              placeholder="Enter Scenario Name"
              {...register("scenarioName")}
            />
            {errors.scenarioName && (
              <p className="text-red-500 text-sm">
                {errors.scenarioName.message}
              </p>
            )}
          </div>
        </div>

        <div className="border dark:border-white/20 rounded-xl p-2 sm:p-6 bg-white dark:bg-lightBlack">
          <h2 className="text-lg font-semibold mb-6 text-secondaryBlack dark:text-white">
            Create Assumptions
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {fields.map((field, index) => (
              <div key={`${field.key}-${index}`} className="flex flex-col">
                {renderField(field)}
              </div>
            ))}
          </div>

          <div className="flex flex-col md:flex-row md:justify-end gap-2 w-full mt-6">
            <Button
              type="button"
              variant="outline"
              onClick={onCancel}
              disabled={isSubmitting}
              className="w-full md:w-auto text-sm sm:text-base border-primaryBrown text-primaryBrown hover:bg-primaryBrown/10 py-4 sm:py-6 rounded-xl cursor-pointer hover:text-primaryBrown dark:text-white dark:bg-transparent"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full md:w-auto text-sm sm:text-base bg-primaryBrown hover:bg-primaryBrown/80 py-4 sm:py-6 rounded-xl cursor-pointer text-white"
            >
              {isSubmitting ? "Creating..." : "Create"}
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
};

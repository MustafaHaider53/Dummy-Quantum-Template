import { z } from "zod";

// Helper function for percentage validation (0-100%)
const percentageSchema = z
  .string()
  .trim()
  .min(1, { message: "This field is required" })
  .regex(/^\d+(\.\d{1,2})?%?$/, {
    message: "Please enter a valid percentage (e.g., 5 or 5%)",
  })
  .transform((val) => val.replace("%", ""))
  .refine(
    (val) => {
      const num = parseFloat(val);
      return num >= 0 && num <= 100;
    },
    { message: "Percentage must be between 0 and 100" }
  );

// Helper function for currency validation
const currencySchema = z
  .string()
  .trim()
  .min(1, { message: "This field is required" })
  .regex(/^\$?\d{1,3}(,\d{3})*(\.\d{2})?$|^\d+(\.\d{2})?$/, {
    message: "Please enter a valid amount (e.g., 27500 or $27,500)",
  })
  .transform((val) => val.replace(/[$,]/g, ""));

// Helper function for rate validation (can be higher than 100%)
const rateSchema = z
  .string()
  .trim()
  .min(1, { message: "This field is required" })
  .regex(/^\d+(\.\d{1,2})?%?$/, {
    message: "Please enter a valid rate (e.g., 5 or 5%)",
  })
  .transform((val) => val.replace("%", ""));

// Helper function for age validation
const ageSchema = z
  .string()
  .trim()
  .min(1, { message: "Age is required" })
  .regex(/^\d+$/, { message: "Please enter a valid age" })
  .refine(
    (val) => {
      const age = parseInt(val);
      return age >= 18 && age <= 100;
    },
    { message: "Age must be between 18 and 100" }
  );

// Helper function for yes/no validation
const yesNoSchema = z
  .string()
  .trim()
  .min(1, { message: "Please select an option" })
  .refine((val) => val.toLowerCase() === "yes" || val.toLowerCase() === "no", {
    message: "Please select Yes or No",
  });

// Main Scenario Schema
export const scenarioSchema = z.object({
  // Scenario Name
  scenarioName: z
    .string()
    .trim()
    .min(1, { message: "Scenario name is required" })
    .min(2, { message: "Scenario name must be at least 2 characters" })
    .max(100, { message: "Scenario name must not exceed 100 characters" })
    .regex(/^[A-Za-z0-9\s\-_]+$/, {
      message:
        "Scenario name can only contain letters, numbers, spaces, hyphens, and underscores",
    }),

  // Basic Financial Assumptions
  growthRate: percentageSchema,
  interestRate: percentageSchema,
  borrowingCapacity: rateSchema,

  // Savings and Refinancing
  savingsPlacedInOffset: percentageSchema,
  reFinanceOnNewPurchase: percentageSchema,
  inflation: percentageSchema,

  // Rental Properties
  occupancyRate: percentageSchema,
  rentalYield: percentageSchema,
  rentalIncreasePA: percentageSchema,

  // Property Acquisition
  acquisitionCosts: percentageSchema,
  payLMIOnFuturePurchases: yesNoSchema,
  renovationReturn: rateSchema,

  // Loan and Expense Details
  baExpenses: percentageSchema,
  newLoanAmountRate: percentageSchema,
  wageGrowth: percentageSchema,

  // Selling and Tax
  sellingCosts: percentageSchema,
  cgtRate: percentageSchema,
  cgt1YDiscount: percentageSchema,

  // Commercial Property
  commercialGrowthRate: percentageSchema,
  commercialNetRentalYield: percentageSchema,
  commercialInterestRate: percentageSchema,
  commercialNewLoanAmount: percentageSchema,
  commercialPropertyManagement: percentageSchema,

  // Superannuation
  superContributionCapPerPerson: currencySchema,
  superSavingsPoolGrowthRate: percentageSchema,
  superInterestRate: percentageSchema,
  superTransferAge: ageSchema,
  superCGTRate: percentageSchema,
  superCGT1YDiscount: percentageSchema,
  superSavingsPlacedInOffset: percentageSchema,
});

// Type helper
export type ScenarioData = z.infer<typeof scenarioSchema>;

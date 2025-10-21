import { z } from "zod";

// Scenario Form Validation Schema
export const scenarioSchema = z.object({
  scenarioName: z
    .string()
    .trim()
    .min(1, { message: "Scenario Name is required" }),

  growthRate: z
    .string()
    .trim()
    .min(1, { message: "Growth Rate is required" })
    .regex(/^\d+(\.\d+)?$/, { message: "Growth Rate must be a valid number" }),

  interestRate: z
    .string()
    .trim()
    .min(1, { message: "Interest Rate is required" })
    .regex(/^\d+(\.\d+)?$/, {
      message: "Interest Rate must be a valid number",
    }),

  borrowingCapacity: z
    .string()
    .trim()
    .min(1, { message: "Borrowing Capacity is required" })
    .regex(/^\d+(\.\d+)?$/, {
      message: "Borrowing Capacity must be a valid number",
    }),

  savingsOffset: z
    .string()
    .trim()
    .min(1, { message: "Savings placed in Offset is required" }),

  refinanceRate: z
    .string()
    .trim()
    .min(1, { message: "Re-Finance on New Purchase is required" }),

  inflation: z.string().trim().min(1, { message: "Inflation is required" }),

  occupancyRate: z
    .string()
    .trim()
    .min(1, { message: "Occupancy Rate is required" }),

  rentalYield: z
    .string()
    .trim()
    .min(1, { message: "Rental Yield is required" }),

  rentalIncrease: z
    .string()
    .trim()
    .min(1, { message: "Rental Increase PA is required" }),

  acquisitionCosts: z
    .string()
    .trim()
    .min(1, { message: "Acquisition Costs is required" }),

  payLMI: z
    .string()
    .trim()
    .min(1, { message: "Pay LMI on future Purchases is required" }),

  renovationReturn: z
    .string()
    .trim()
    .min(1, { message: "Renovation Return is required" }),

  BAExpenses: z.string().trim().min(1, { message: "BA Expenses is required" }),

  newLoanAmountRate: z
    .string()
    .trim()
    .min(1, { message: "New Loan Amount Rate is required" }),

  wageGrowth: z.string().trim().min(1, { message: "Wage Growth is required" }),

  sellingCosts: z
    .string()
    .trim()
    .min(1, { message: "Selling Costs is required" }),

  cgtRate: z.string().trim().min(1, { message: "CGT Rate is required" }),

  cgt1YDiscount: z
    .string()
    .trim()
    .min(1, { message: "CGT 1Y Discount is required" }),

  commercialGrowthRate: z
    .string()
    .trim()
    .min(1, { message: "Commercial Growth Rate is required" }),

  commercialNetRentalYield: z
    .string()
    .trim()
    .min(1, { message: "Commercial Net Rental Yield is required" }),

  commercialInterestRate: z
    .string()
    .trim()
    .min(1, { message: "Commercial Interest Rate is required" }),

  commercialNewLoanAmount: z
    .string()
    .trim()
    .min(1, { message: "Commercial New Loan Amount is required" }),

  commercialPropertyManagement: z
    .string()
    .trim()
    .min(1, { message: "Commercial Property Management is required" }),

  superContributionCap: z
    .string()
    .trim()
    .min(1, { message: "Super Contribution Cap Per-Person is required" }),

  superSavingsPoolGrowthRate: z
    .string()
    .trim()
    .min(1, { message: "Super Savings Pool Growth Rate is required" }),

  superInterestRate: z
    .string()
    .trim()
    .min(1, { message: "Super Interest Rate is required" }),

  superTransferAge: z
    .string()
    .trim()
    .min(1, { message: "Super Transfer Age is required" }),

  superCGTRate: z
    .string()
    .trim()
    .min(1, { message: "Super CGT Rate is required" }),

  superCGT1YDiscount: z
    .string()
    .trim()
    .min(1, { message: "Super CGT 1Y Discount is required" }),

  superSavingsInOffset: z
    .string()
    .trim()
    .min(1, { message: "Super savings placed in offset is required" }),
});

// Type helper
export type ScenarioFormData = z.infer<typeof scenarioSchema>;

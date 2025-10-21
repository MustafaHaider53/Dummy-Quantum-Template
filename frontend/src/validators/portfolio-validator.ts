import { z } from "zod";

export const propertyFormSchema = z
  .object({
    address: z
      .string()
      .trim()
      .min(1, "Please Enter Address.")
      .max(100, "Address must be at most 100 characters.")
      .regex(
        /^[A-Za-z0-9\s.,!@#$%^&()\-_=+\[\]{};:'"\\|/?<>`~]+$/,
        "Address must contain only letters, numbers, spaces, and valid symbols."
      ),

    property_type: z.enum(["COMMERCIAL", "RESIDENTIAL"], {
      errorMap: () => ({ message: "Please select a property type" }),
    }),

    beds: z
      .union([z.string(), z.number()])
      .transform((val) => {
        if (val === "" || val === null || val === undefined) return undefined;
        const num = typeof val === "string" ? parseFloat(val) : val;
        return isNaN(num) ? undefined : num;
      })
      .pipe(
        z
          .number({ required_error: "Beds is required" })
          .int()
          .min(0, "Beds must be at least 0")
          .max(99, "Beds must be less than 100")
      ),

    baths: z
      .union([z.string(), z.number()])
      .transform((val) => {
        if (val === "" || val === null || val === undefined) return undefined;
        const num = typeof val === "string" ? parseFloat(val) : val;
        return isNaN(num) ? undefined : num;
      })
      .pipe(
        z
          .number({ required_error: "Baths is required" })
          .int()
          .min(0, "Baths must be at least 0")
          .max(99, "Baths must be less than 100")
      ),

    cars: z
      .union([z.string(), z.number()])
      .transform((val) => {
        if (val === "" || val === null || val === undefined) return undefined;
        const num = typeof val === "string" ? parseFloat(val) : val;
        return isNaN(num) ? undefined : num;
      })
      .pipe(
        z
          .number({ required_error: "Cars is required" })
          .int()
          .min(0, "Cars must be at least 0")
          .max(99, "Cars must be less than 100")
      ),

    year_built: z
      .union([z.string(), z.number()])
      .transform((val) => {
        if (val === "" || val === null || val === undefined) return undefined;
        const num = typeof val === "string" ? parseFloat(val) : val;
        return isNaN(num) ? undefined : num;
      })
      .pipe(
        z
          .number({ required_error: "Year built is required" })
          .int()
          .min(1800, "Invalid year")
          .max(new Date().getFullYear(), "Year cannot be in the future")
          .optional()
      ),

    land_size: z
      .union([z.string(), z.number()])
      .transform((val) => {
        if (val === "" || val === null || val === undefined) return undefined;
        const num = typeof val === "string" ? parseFloat(val) : val;
        return isNaN(num) ? undefined : num;
      })
      .pipe(
        z
          .number({ required_error: "Land size is required" })
          .finite()
          .positive("Land size must be a positive number")
      ),

    annual_growth: z
      .union([z.string(), z.number()])
      .transform((val) => {
        if (val === "" || val === null || val === undefined) return undefined;
        const num = typeof val === "string" ? parseFloat(val) : val;
        return isNaN(num) ? undefined : num;
      })
      .pipe(
        z
          .number({ required_error: "Annual growth is required" })
          .min(0, "Annual growth cannot be less than 0")
          .max(100, "Annual growth cannot exceed 100")
      ),

    vacancy_rate: z
      .union([z.string(), z.number()])
      .transform((val) => {
        if (val === "" || val === null || val === undefined) return undefined;
        const num = typeof val === "string" ? parseFloat(val) : val;
        return isNaN(num) ? undefined : num;
      })
      .pipe(
        z
          .number({ required_error: "Vacancy rate is required" })
          .min(0, "Vacancy rate cannot be less than 0")
          .max(100, "Vacancy rate cannot exceed 100")
      ),

    renovation_budget: z
      .union([z.string(), z.number()])
      .transform((val) => {
        if (val === "" || val === null || val === undefined) return undefined;
        const num = typeof val === "string" ? parseFloat(val) : val;
        return isNaN(num) ? undefined : num;
      })
      .pipe(
        z
          .number({ required_error: "Renovation budget is required" })
          .positive("Renovation budget must be a positive number")
      ),

    uplift: z
      .union([z.string(), z.number()])
      .transform((val) => {
        if (val === "" || val === null || val === undefined) return undefined;
        const num = typeof val === "string" ? parseFloat(val) : val;
        return isNaN(num) ? undefined : num;
      })
      .pipe(
        z
          .number({ required_error: "Uplift is required" })
          .min(0, "Uplift must be at least 0")
          .max(100, "Uplift cannot exceed 100")
      ),

    yield_adjustment: z
      .union([z.string(), z.number()])
      .transform((val) => {
        if (val === "" || val === null || val === undefined) return undefined;
        const num = typeof val === "string" ? parseFloat(val) : val;
        return isNaN(num) ? undefined : num;
      })
      .pipe(
        z
          .number({ required_error: "Yield adjustment is required" })
          .min(0)
          .max(100)
      ),

    capital_growth_stretch: z
      .union([z.string(), z.number()])
      .transform((val) => {
        if (val === "" || val === null || val === undefined) return undefined;
        const num = typeof val === "string" ? parseFloat(val) : val;
        return isNaN(num) ? undefined : num;
      })
      .pipe(
        z
          .number({ required_error: "Capital growth stretch is required" })
          .min(0)
          .max(100)
      ),

    purchase_price: z
      .union([z.string(), z.number()])
      .transform((val) => {
        if (val === "" || val === null || val === undefined) return undefined;
        const num = typeof val === "string" ? parseFloat(val) : val;
        return isNaN(num) ? undefined : num;
      })
      .pipe(
        z
          .number({ required_error: "Purchase price is required" })
          .positive("Purchase price must be greater than 0")
          .finite()
      ),

    current_value: z
      .union([z.string(), z.number()])
      .transform((val) => {
        if (val === "" || val === null || val === undefined) return undefined;
        const num = typeof val === "string" ? parseFloat(val) : val;
        return isNaN(num) ? undefined : num;
      })
      .pipe(
        z
          .number({ required_error: "Current value is required" })
          .positive()
          .finite()
      ),

    deposit_amount: z
      .union([z.string(), z.number()])
      .transform((val) => {
        if (val === "" || val === null || val === undefined) return undefined;
        const num = typeof val === "string" ? parseFloat(val) : val;
        return isNaN(num) ? undefined : num;
      })
      .pipe(
        z
          .number({ required_error: "Deposit amount is required" })
          .positive()
          .finite()
      ),

    loan_amount: z
      .union([z.string(), z.number()])
      .transform((val) => {
        if (val === "" || val === null || val === undefined) return undefined;
        const num = typeof val === "string" ? parseFloat(val) : val;
        return isNaN(num) ? undefined : num;
      })
      .pipe(
        z
          .number({ required_error: "Loan amount is required" })
          .positive()
          .finite()
      ),

    interest_rate: z
      .union([z.string(), z.number()])
      .transform((val) => {
        if (val === "" || val === null || val === undefined) return undefined;
        const num = typeof val === "string" ? parseFloat(val) : val;
        return isNaN(num) ? undefined : num;
      })
      .pipe(
        z
          .number({ required_error: "Interest rate is required" })
          .min(0, "Interest rate cannot be negative")
          .max(100, "Interest rate cannot exceed 100")
      ),

    loan_term: z
      .union([z.string(), z.number()])
      .transform((val) => {
        if (val === "" || val === null || val === undefined) return undefined;
        const num = typeof val === "string" ? parseFloat(val) : val;
        return isNaN(num) ? undefined : num;
      })
      .pipe(
        z
          .number({ required_error: "Loan term is required" })
          .int("Loan term must be an integer")
          .positive("Loan term must be greater than 0")
      ),

    stamp_duty: z
      .union([z.string(), z.number()])
      .transform((val) => {
        if (val === "" || val === null || val === undefined) return undefined;
        const num = typeof val === "string" ? parseFloat(val) : val;
        return isNaN(num) ? undefined : num;
      })
      .pipe(
        z
          .number({ required_error: "Stamp duty is required" })
          .positive("Stamp duty must be greater than 0")
          .finite()
      ),

    // --- Rental ---
    weekly_rent: z
      .union([z.string(), z.number()])
      .transform((val) => {
        if (val === "" || val === null || val === undefined) return undefined;
        const num = typeof val === "string" ? parseFloat(val) : val;
        return isNaN(num) ? undefined : num;
      })
      .pipe(
        z
          .number({ required_error: "Weekly rent is required" })
          .positive("Weekly rent must be greater than 0")
      ),

    // ✅ FIXED: Changed to match API expectations
    rental_status: z.enum(["PAID", "UNPAID", "PAST_DUE"], {
      errorMap: () => ({ message: "Please select rental status" }),
    }),

    lease_start_date: z
      .string()
      .min(1, "Lease start date is required")
      .refine((val) => !isNaN(Date.parse(val)), {
        message: "Invalid lease start date",
      }),

    lease_end_date: z
      .string()
      .min(1, "Lease end date is required")
      .refine((val) => !isNaN(Date.parse(val)), {
        message: "Invalid lease end date",
      }),

    // --- Expenses ---
    council_rate: z
      .union([z.string(), z.number()])
      .transform((val) => {
        if (val === "" || val === null || val === undefined) return undefined;
        const num = typeof val === "string" ? parseFloat(val) : val;
        return isNaN(num) ? undefined : num;
      })
      .pipe(
        z
          .number({ required_error: "Council rate is required" })
          .positive("Council rate must be greater than 0")
          .finite()
      ),

    water_rate: z
      .union([z.string(), z.number()])
      .transform((val) => {
        if (val === "" || val === null || val === undefined) return undefined;
        const num = typeof val === "string" ? parseFloat(val) : val;
        return isNaN(num) ? undefined : num;
      })
      .pipe(
        z
          .number({ required_error: "Water rate is required" })
          .positive("Water rate must be greater than 0")
          .finite()
      ),

    insurance_rate: z
      .union([z.string(), z.number()])
      .transform((val) => {
        if (val === "" || val === null || val === undefined) return undefined;
        const num = typeof val === "string" ? parseFloat(val) : val;
        return isNaN(num) ? undefined : num;
      })
      .pipe(
        z
          .number({ required_error: "Insurance rate is required" })
          .positive("Insurance rate must be greater than 0")
          .finite()
      ),

    property_management: z
      .union([z.string(), z.number()])
      .transform((val) => {
        if (val === "" || val === null || val === undefined) return undefined;
        const num = typeof val === "string" ? parseFloat(val) : val;
        return isNaN(num) ? undefined : num;
      })
      .pipe(
        z
          .number({ required_error: "Property management fee is required" })
          .positive("Property management fee must be greater than 0")
          .finite()
      ),

    maintenance_reserve: z
      .union([z.string(), z.number()])
      .transform((val) => {
        if (val === "" || val === null || val === undefined) return undefined;
        const num = typeof val === "string" ? parseFloat(val) : val;
        return isNaN(num) ? undefined : num;
      })
      .pipe(
        z
          .number({ required_error: "Maintenance reserve is required" })
          .positive("Maintenance reserve must be greater than 0")
          .finite()
      ),

    strata_fee: z
      .union([z.string(), z.number()])
      .transform((val) => {
        if (val === "" || val === null || val === undefined) return undefined;
        const num = typeof val === "string" ? parseFloat(val) : val;
        return isNaN(num) ? undefined : num;
      })
      .pipe(
        z
          .number({ required_error: "Strata fee is required" })
          .positive("Strata fee must be greater than 0")
          .finite()
      ),
  })
  .refine(
    (data) => {
      const start = Date.parse(data.lease_start_date);
      const end = Date.parse(data.lease_end_date);
      return !isNaN(start) && !isNaN(end) && end >= start;
    },
    {
      message: "Lease end date must be after start date",
      path: ["lease_end_date"],
    }
  );

export type PropertyFormSchema = z.infer<typeof propertyFormSchema>;

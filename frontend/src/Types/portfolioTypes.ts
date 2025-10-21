export type RentalStatus = "PAID" | "UNPAID" | "PAST_DUE";
export type PropertyType = "RESIDENTIAL" | "COMMERCIAL";

export type addPropertyPayload = {
  // --- Property details ---
  address: string;
  property_type: PropertyType | undefined;
  beds: number | undefined;
  baths: number | undefined;
  cars: number | undefined;
  year_built: string;
  land_size: number | undefined;

  annual_growth: number | undefined;
  vacancy_rate: number | undefined;
  renovation_budget: number | undefined;
  uplift: number | undefined;
  yield_adjustment: number | undefined;
  capital_growth_stretch: number | undefined;

  purchase_price: number | undefined;
  current_value: number | undefined;
  deposit_amount: number | undefined;
  loan_amount: number | undefined;
  interest_rate: number | undefined;
  loan_term: number | undefined;
  stamp_duty: number | undefined;

  // --- Rental ---
  weekly_rent: number | undefined;
  rental_status: RentalStatus | undefined;
  lease_start_date: string | undefined;
  lease_end_date: string | undefined;

  // --- Expenses ---
  council_rate: number | undefined;
  water_rate: number | undefined;
  insurance_rate: number | undefined;
  property_management: number | undefined;
  maintenance_reserve: number | undefined;
  strata_fee: number | undefined;

  // --- Optional: Coordinates from Google Maps ---
  latitude?: number;
  longitude?: number;
};

export interface addPropertyResponse {
  // System
  id?: string | null;
  is_delete?: boolean | null;

  // Core details
  address?: string | null;
  property_type?: "RESIDENTIAL" | "COMMERCIAL" | string | null;

  // Features
  beds?: number | null;
  baths?: number | null;
  cars?: number | null;
  year_built?: number | null;
  land_size?: number | null;

  // Financials / growth
  purchase_price?: number | null;
  current_value?: number | null;
  deposit_amount?: number | null;
  loan_amount?: number | null;
  interest_rate?: number | null;
  loan_term?: number | null;
  stamp_duty?: number | null;

  annual_growth?: number | null;
  capital_growth_stretch?: number | null;
  vacancy_rate?: number | null;
  uplift?: number | null;
  yield_adjustment?: number | null;

  // Rental
  weekly_rent?: number | null;
  rental_status?: "PAID" | "UNPAID" | "PAST_DUE" | string | null;
  lease_start_date?: string | null;
  lease_end_date?: string | null;

  // Expenses (annual)
  council_rate?: number | null;
  water_rate?: number | null;
  insurance_rate?: number | null;
  property_management?: number | null;
  maintenance_reserve?: number | null;
  strata_fee?: number | null;

  // Renovation
  renovation_budget?: number | null;

  // Optional: Coordinates
  latitude?: number | null;
  longitude?: number | null;
}

import { END_POINT } from "@/lib/apiURL";
import apiInvoker from "@/lib/apiInvoker"
import type { addPropertyPayload, addPropertyResponse } from "@/Types/portfolioTypes";


export const addPropertyService =(payload:addPropertyPayload)=>{
   return apiInvoker<addPropertyResponse>(END_POINT.user.portfolio.property,"POST",payload);
}

export interface PropertyRecord{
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
  lease_start_date?: string | null; // ISO 'YYYY-MM-DD'
  lease_end_date?: string | null;   // ISO 'YYYY-MM-DD'

  // Expenses (annual)
  council_rate?: number | null;
  water_rate?: number | null;
  insurance_rate?: number | null;
  property_management?: number | null;
  maintenance_reserve?: number | null;
  strata_fee?: number | null;

  // Renovation
  renovation_budget?: number | null;
}
export interface getPropertyListResponse{
    properties:PropertyRecord[]
}
export const getPropertyListService= ()=>{
    return apiInvoker<PropertyRecord[]>(END_POINT.user.portfolio.property,"GET")
}

// Update Property
export interface updatePropertyPayload {
  name: string;
}

export interface updatePropertyResponse {
  message: string;
}

export const updatePropertyService = (id: string, payload: addPropertyPayload) => {
  return apiInvoker<updatePropertyResponse>(
    `${END_POINT.user.portfolio.property}/${id}`,
    "PATCH",
    payload
  );
};
// Delete Property
export interface deletePropertyResponse {
  message: string;
}

export const deletePropertyService = (id: string) => {
  return apiInvoker<deletePropertyResponse>(
    `${END_POINT.user.portfolio.property}/${id}`,
    "DELETE"
  );
};

export interface getPropertyDetailResponse{

  address: string | null;
  property_type: "RESIDENTIAL" | "COMMERCIAL" | null;
  beds: number | null;
  baths: number | null;
  cars: number | null;
  year_built: number | null;
  land_size: number | null;


  annual_growth: number | null;
  vacancy_rate: number | null;
  renovation_budget: number | null;
  uplift: number | null;
  yield_adjustment: number | null;
  capital_growth_stretch: number | null;

  purchase_price: number | null;
  current_value: number | null;
  deposit_amount: number | null;
  loan_amount: number | null;
  interest_rate: number | null;
  loan_term: number | null;
  stamp_duty: number | null;


  weekly_rent: number | null;
  rental_status: "PAID" | "UNPAID" | "PAST_DUE" | null;
  lease_start_date: string | null; // ISO (YYYY-MM-DD)
  lease_end_date: string | null;

  council_rate: number | null;
  water_rate: number | null;
  insurance_rate: number | null;
  property_management: number | null;
  maintenance_reserve: number | null;
  strata_fee: number | null;


  id: string | null;
  is_delete: boolean | null;


  total_equity: number | null;
  borrowable_equity_80_lvr: number | null;
  growth_since_purchase: number | null;
  compound_growth_rate_pa: number | null;
  rental_income: number | null;
  income_pa: number | null;
  expense_pa: number | null;
  rental_yield: number | null;
  cashflow_pa: number | null;
  yield_on_loan_amount: number | null;
  yield_on_purchase_price: number | null;
}
export const getPropertyDetailService=(id: string)=>{
    return apiInvoker<getPropertyDetailResponse>(
    `${END_POINT.user.portfolio.property}/${id}`,
    "GET"
  );
}
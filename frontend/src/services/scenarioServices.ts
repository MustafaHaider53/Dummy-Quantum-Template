// services/scenarioServices.ts
import api from "@/lib/axiosInstance";
import { END_POINT } from "@/lib/apiURL";
import type { ScenarioData } from "@/validators/scenario-validator";

/* ===================== Types ===================== */
export interface AssumptionPayload {
  id?: string;
  scenario_id?: string;

  growth_rate?: number;
  interest_rate?: number;
  borrowing_capacity?: number;
  savings_placed_offset?: number;
  re_finance_new_purchase?: number;
  inflation?: number;
  occupancy_rate?: number;
  rental_yield?: number;
  rental_increase_pa?: number;
  acquisition_costs?: number;
  pay_lmi_future_purchases?: boolean;
  renovation_return?: number;
  ba_expenses?: number;
  new_loan_amount?: number;
  wage_growth?: number;
  selling_costs?: number;
  cgt_rate?: number;
  cgt_discount?: number;
  commercial_growth_rate?: number;
  commercial_rental_yield?: number;
  commercial_interest_rate?: number;
  commercial_new_loan_amount?: number;
  commercial_property_management?: number;
  super_contribution_cap?: number;
  super_savings_growth_rate?: number;
  super_interest_rate?: number;
  super_transfer_age?: number;
  super_cgt_rate?: number;
  super_cgt_discount?: number;
  super_savings_offset?: number;

  created_at?: string;
  updated_at?: string;
}

export interface CreateScenarioPayload {
  name: string;
  assumption: AssumptionPayload;
  responses?: unknown[];
}

export interface CreateScenarioResponse extends CreateScenarioPayload {
  id: string;
  created_at?: string;
  updated_at?: string;
}

// Get Scenarios Response Type
export interface GetScenariosResponse {
  id: string;
  name: string;
  created_at: string;
  updated_at: string;
  assumption?: AssumptionPayload;
  responses?: unknown[];
}

// Compare Scenarios Types
export interface CompareScenarioRequest {
  scenario_ids: string[];
  metrics?: string[]; // Optional: specify which metrics to compare
}

export interface CompareScenarioResponse {
  scenarios: {
    [scenarioId: string]: {
      id: string;
      name: string;
      metrics: {
        portfolioValue: Array<{ year: number; value: number }>;
        passiveIncome: Array<{ year: number; value: number }>;
        totalDebt: Array<{ year: number; value: number }>;
        cumulativePosition: Array<{ year: number; value: number }>;
        equityPosition: Array<{ year: number; value: number }>;
        borrowingCapacity: Array<{ year: number; value: number }>;
        monthlySavings: Array<{ year: number; value: number }>;
      };
    };
  };
  comparison: {
    summary: {
      bestPerforming: string;
      riskLevel: "low" | "medium" | "high";
      recommendedAction: string;
    };
  };
}

// Calculate Scenario Response Type
export interface CalculateScenarioResponse {
  id: string;
  scenario_name: string;
  calculations: {
    equityPosition: Array<{ year: number; value: number }>;
    passiveIncome: Array<{ year: number; value: number }>;
    borrowingCapacity: Array<{ year: number; value: number }>;
    monthlySavings: Array<{ year: number; value: number }>;
    totalDebt: Array<{ year: number; value: number }>;
    netWorth: Array<{ year: number; value: number }>;
    cashFlow: Array<{ year: number; value: number }>;
  };
  summary: {
    totalInvestment: number;
    projectedValue: number;
    totalReturns: number;
    riskScore: number;
  };
}

/* ===================== Helpers ===================== */
const toNum = (v: unknown): number | undefined => {
  if (v === null || v === undefined) return undefined;
  if (typeof v === "number") return Number.isFinite(v) ? v : undefined;
  const s = String(v).replace(/[%,$\s,]/g, "");
  const n = Number(s);
  return Number.isFinite(n) ? n : undefined;
};

const toBool = (v: unknown): boolean | undefined => {
  if (typeof v === "boolean") return v;
  if (v === null || v === undefined) return undefined;
  const s = String(v).trim().toLowerCase();
  if (["yes", "true", "1"].includes(s)) return true;
  if (["no", "false", "0"].includes(s)) return false;
  return undefined;
};

/** remove undefined keys recursively */
const prune = <T extends Record<string, any>>(obj: T): T => {
  const out: Record<string, any> = {};
  Object.entries(obj).forEach(([k, v]) => {
    if (v === undefined) return;
    if (v && typeof v === "object" && !Array.isArray(v)) {
      const nested = prune(v);
      if (Object.keys(nested).length) out[k] = nested;
    } else out[k] = v;
  });
  return out as T;
};

/* ========== Form -> API payload mapper ========== */
export const mapScenarioFormToPayload = (
  f: ScenarioData
): CreateScenarioPayload => {
  const now = new Date().toISOString();

  const payload: CreateScenarioPayload = {
    name: f.scenarioName?.trim() || "Untitled",
    assumption: {
      growth_rate: toNum(f.growthRate),
      interest_rate: toNum(f.interestRate),
      borrowing_capacity: toNum(f.borrowingCapacity),
      savings_placed_offset: toNum(f.savingsPlacedInOffset),
      re_finance_new_purchase: toNum(f.reFinanceOnNewPurchase),
      inflation: toNum(f.inflation),
      occupancy_rate: toNum(f.occupancyRate),
      rental_yield: toNum(f.rentalYield),
      rental_increase_pa: toNum(f.rentalIncreasePA),
      acquisition_costs: toNum(f.acquisitionCosts),
      pay_lmi_future_purchases: toBool(f.payLMIOnFuturePurchases),
      renovation_return: toNum(f.renovationReturn),
      ba_expenses: toNum(f.baExpenses),
      new_loan_amount: toNum(f.newLoanAmountRate),
      wage_growth: toNum(f.wageGrowth),
      selling_costs: toNum(f.sellingCosts),
      cgt_rate: toNum(f.cgtRate),
      cgt_discount: toNum(f.cgt1YDiscount),
      commercial_growth_rate: toNum(f.commercialGrowthRate),
      commercial_rental_yield: toNum(f.commercialNetRentalYield),
      commercial_interest_rate: toNum(f.commercialInterestRate),
      commercial_new_loan_amount: toNum(f.commercialNewLoanAmount),
      commercial_property_management: toNum(f.commercialPropertyManagement),
      super_contribution_cap: toNum(f.superContributionCapPerPerson),
      super_savings_growth_rate: toNum(f.superSavingsPoolGrowthRate),
      super_interest_rate: toNum(f.superInterestRate),
      super_transfer_age: toNum(f.superTransferAge),
      super_cgt_rate: toNum(f.superCGTRate),
      super_cgt_discount: toNum(f.superCGT1YDiscount),
      super_savings_offset: toNum(f.superSavingsPlacedInOffset),
      created_at: now,
      updated_at: now,
    },
    responses: [],
  };

  return prune(payload);
};

/* ===================== API Calls ===================== */

/** 1. Create: POST /scenarios */
export const createScenarioService = async (
  form: ScenarioData
): Promise<CreateScenarioResponse> => {
  const payload = mapScenarioFormToPayload(form);
  console.log("Creating scenario with payload:", payload);

  const { data } = await api.post<CreateScenarioResponse>(
    END_POINT.user.scenarios.addScenarios,
    payload
  );
  return data;
};

/** 2. Get All Scenarios: GET /scenarios */
export const getScenariosService = async (): Promise<
  GetScenariosResponse[]
> => {
  console.log("Fetching all scenarios");

  const { data } = await api.get<GetScenariosResponse[]>(
    END_POINT.user.scenarios.addScenarios
  );
  return data;
};

/** 3. Calculate/Apply: GET /scenarios/:id/calculate */
export const calculateScenarioService = async (
  id: string
): Promise<CalculateScenarioResponse> => {
  console.log("Calculating scenario:", id);

  const { data } = await api.get<CalculateScenarioResponse>(
    END_POINT.user.scenarios.calculate(id),
    { timeout: 60000 } // 60 seconds timeout for calculation
  );
  return data;
};

/** 4. Compare Scenarios: POST /scenarios/compare */
export const compareScenariosService = async (
  scenarioIds: string[]
): Promise<CompareScenarioResponse> => {
  const payload: CompareScenarioRequest = {
    scenario_ids: scenarioIds,
    metrics: [
      "portfolioValue",
      "passiveIncome",
      "totalDebt",
      "cumulativePosition",
    ],
  };

  console.log("Comparing scenarios:", payload);

  const { data } = await api.post<CompareScenarioResponse>(
    "/scenarios/compare", // Direct endpoint since it's not in END_POINT
    payload
  );
  return data;
};

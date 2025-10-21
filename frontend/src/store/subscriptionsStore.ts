import { create } from "zustand";
import type { PlansResponse } from "@/services/payments";


interface PlansState {
  plans: PlansResponse | null;
  setPlans: (plans: PlansResponse) => void;
  clearPlans: () => void;
}

export const subscriptionsStore = create<PlansState>((set) => ({
  plans: null,
  setPlans: (plans) => set({ plans }),
  clearPlans: () => set({ plans: null }),
}));

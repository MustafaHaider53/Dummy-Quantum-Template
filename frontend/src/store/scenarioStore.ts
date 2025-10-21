// store/scenarioStore.ts
import { create } from "zustand";

export type ScenarioListItem = {
  id: string;
  name: string;
  propertyCount?: number;
  date?: string; // "YYYY-MM-DD"
};

type ScenarioState = {
  scenarios: ScenarioListItem[];
  setScenarios: (list: ScenarioListItem[]) => void;
  addScenario: (item: ScenarioListItem) => void;
  updateScenario: (id: string, partial: Partial<ScenarioListItem>) => void;
  removeScenario: (id: string) => void;
  reset: () => void;
};

export const useScenarioStore = create<ScenarioState>((set) => ({
  scenarios: [],
  setScenarios: (list) => set({ scenarios: list }),
  addScenario: (item) => set((s) => ({ scenarios: [item, ...s.scenarios] })),
  updateScenario: (id, partial) =>
    set((s) => ({
      scenarios: s.scenarios.map((it) =>
        it.id === id ? { ...it, ...partial } : it
      ),
    })),
  removeScenario: (id) =>
    set((s) => ({ scenarios: s.scenarios.filter((it) => it.id !== id) })),
  reset: () => set({ scenarios: [] }),
}));

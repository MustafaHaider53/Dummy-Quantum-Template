// src/store/scenarioStore.ts
import { create } from "zustand";

interface Scenario {
  id: string;
  name: string;
  propertyCount: number;
  date?: string;
}

interface ScenarioState {
  scenarios: Scenario[];
  deleteScenario: (id: string) => void;
  addScenario: (scenario: Scenario) => void;
  setScenarios: (scenarios: Scenario[]) => void;
}

export const useScenarioStore = create<ScenarioState>((set) => ({
  scenarios: [
    { id: "1", name: "Scenario Name", propertyCount: 1, date: "2023-10-01" },
    { id: "2", name: "Scenario Name", propertyCount: 1, date: "2023-10-02" },
    { id: "3", name: "Scenario Name", propertyCount: 1, date: "2023-10-03" },
  ],
  deleteScenario: (id) =>
    set((state) => ({
      scenarios: state.scenarios.filter((s) => s.id !== id),
    })),
  addScenario: (scenario) =>
    set((state) => ({
      scenarios: [...state.scenarios, scenario],
    })),
  setScenarios: (scenarios) => set(() => ({ scenarios })),
}));

// hooks/useScenarios.tsx
import { AxiosError } from "axios";
import { toast } from "sonner";
import type { ScenarioData } from "@/validators/scenario-validator";
import {
  createScenarioService,
  getScenariosService,
  calculateScenarioService,
  compareScenariosService,
  type GetScenariosResponse,
  type CalculateScenarioResponse,
  type CompareScenarioResponse,
} from "@/services/scenarioServices";
import { useScenarioStore } from "@/store/scenarioStore";

export const useScenarios = () => {
  const { addScenario, setScenarios } = useScenarioStore();

  // Create new scenario
  const createScenario = async (form: ScenarioData) => {
    try {
      const res = await createScenarioService(form);

      // Keep UI list in sync
      addScenario({
        id: res.id,
        name: res.name,
        propertyCount: 0,
        date: new Date().toISOString().slice(0, 10),
      });

      toast.success("Scenario created successfully!");
      return res;
    } catch (err) {
      const ax = err as AxiosError<any>;
      const msg =
        (Array.isArray(ax?.response?.data) && ax.response?.data.join(" ")) ||
        ax?.response?.data?.message ||
        ax?.message ||
        "Failed to create scenario";
      toast.error(msg);
      throw err;
    }
  };

  // Get all scenarios
  const getScenarios = async (): Promise<GetScenariosResponse[]> => {
    try {
      const scenarios = await getScenariosService();

      // Update store
      setScenarios(
        scenarios.map((scenario) => ({
          id: scenario.id,
          name: scenario.name,
          propertyCount: 0, // You can calculate this from scenario data if needed
          date: scenario.created_at.slice(0, 10),
        }))
      );

      return scenarios;
    } catch (err) {
      const ax = err as AxiosError<any>;
      const msg =
        ax?.response?.data?.message ||
        ax?.message ||
        "Failed to fetch scenarios";
      toast.error(msg);
      throw err;
    }
  };

  // Calculate/Apply scenario
  const calculateScenario = async (
    scenarioId: string
  ): Promise<CalculateScenarioResponse> => {
    try {
      console.log("Calculating scenario:", scenarioId);
      const result = await calculateScenarioService(scenarioId);

      // You can add success toast if needed
      // toast.success("Scenario calculated successfully!");

      return result;
    } catch (err) {
      const ax = err as AxiosError<any>;
      const msg =
        ax?.response?.data?.message ||
        ax?.message ||
        "Failed to calculate scenario";
      toast.error(msg);
      throw err;
    }
  };

  // Compare scenarios
  const compareScenarios = async (
    scenarioIds: string[]
  ): Promise<CompareScenarioResponse> => {
    try {
      if (scenarioIds.length < 2) {
        throw new Error("At least 2 scenarios are required for comparison");
      }

      console.log("Comparing scenarios:", scenarioIds);
      const result = await compareScenariosService(scenarioIds);

      toast.success(`Successfully compared ${scenarioIds.length} scenarios!`);
      return result;
    } catch (err) {
      const ax = err as AxiosError<any>;
      const msg =
        ax?.response?.data?.message ||
        ax?.message ||
        "Failed to compare scenarios";
      toast.error(msg);
      throw err;
    }
  };

  // Get scenario by ID (helper function)
  const getScenarioById = async (scenarioId: string) => {
    try {
      const scenarios = await getScenarios();
      return scenarios.find((scenario) => scenario.id === scenarioId);
    } catch (err) {
      console.error("Failed to get scenario by ID:", err);
      throw err;
    }
  };

  return {
    createScenario,
    getScenarios,
    calculateScenario,
    compareScenarios,
    getScenarioById,
  };
};

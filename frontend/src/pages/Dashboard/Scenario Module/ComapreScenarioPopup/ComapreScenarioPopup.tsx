import { Button } from "@/components/ui/button";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { X } from "lucide-react";
import { useForm, Controller } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { useEffect, useMemo, useState } from "react";
import { useScenarios } from "@/hooks/useScenarios";
import { toast } from "sonner";

/* ===================== Types ===================== */
interface CompareScenarioType {
  scenario1: string;
  scenario2: string;
}
interface ScenarioOption {
  id: string;
  name: string;
}

/* ===================== CORS-safe scenarios fetch ===================== */
/** Plain GET without custom headers/cookies → avoids preflight */
const API_SCENARIOS = "https://dev.api.thequantumedge.com.au/api/v1/scenarios";

/** Module-level cache (prevents duplicate calls / 429 in StrictMode) */
let __scenariosCache: ScenarioOption[] | null = null;
let __scenariosPromise: Promise<ScenarioOption[]> | null = null;

const fetchScenariosNoPreflight = async (): Promise<ScenarioOption[]> => {
  const res = await fetch(API_SCENARIOS, {
    method: "GET",
    credentials: "omit", // no cookies
    mode: "cors",
  });
  if (!res.ok) throw new Error(`Scenarios HTTP ${res.status}`);

  const json = await res.json();
  const list: any[] = Array.isArray(json)
    ? json
    : Array.isArray(json?.data)
    ? json.data
    : [];

  return list.map((s) => ({
    id: String(s.id ?? s.uuid ?? s._id ?? ""),
    name: String(s.name ?? s.title ?? "Scenario"),
  }));
};

const fetchScenariosOnce = async (): Promise<ScenarioOption[]> => {
  if (__scenariosCache) return __scenariosCache;
  if (!__scenariosPromise) {
    __scenariosPromise = fetchScenariosNoPreflight().then((r) => {
      __scenariosCache = r;
      return r;
    });
  }
  return __scenariosPromise;
};

/* ===================== Component ===================== */
export const CompareScenarioPopup = () => {
  const navigate = useNavigate();

  // NOTE: we only use compareScenarios from the hook.
  // We intentionally do NOT use getScenarios here to avoid preflight CORS via axios.
  const { compareScenarios } = useScenarios();

  const [scenarios, setScenarios] = useState<ScenarioOption[]>([]);
  const [loading, setLoading] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { isSubmitting },
    reset,
    watch,
  } = useForm<CompareScenarioType>({
    defaultValues: {
      scenario1: "",
      scenario2: "",
    },
  });

  const selectedScenario1 = watch("scenario1");

  // Fetch scenarios once (CORS-safe)
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const list = await fetchScenariosOnce();
        if (!cancelled) setScenarios(list);
      } catch (error) {
        console.error("Failed to fetch scenarios (popup):", error);
        // Fallback dummy to keep UI usable
        if (!cancelled) {
          setScenarios([
            { id: "scenario-1", name: "Base Scenario" },
            { id: "scenario-2", name: "Premium Strategy" },
            { id: "scenario-3", name: "Conservative Plan" },
            { id: "scenario-4", name: "Aggressive Growth" },
          ]);
          toast.error("Failed to load scenarios – using sample list.");
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  // Filter scenarios for second dropdown (exclude selected scenario1)
  const availableScenariosForSecond = useMemo(
    () => scenarios.filter((s) => s.id !== selectedScenario1),
    [scenarios, selectedScenario1]
  );

  const onSubmit = async (data: CompareScenarioType) => {
    try {
      if (!data.scenario1 || !data.scenario2) {
        toast.error("Please select both scenarios.");
        return;
      }
      if (data.scenario1 === data.scenario2) {
        toast.error("Please select two different scenarios.");
        return;
      }

      setLoading(true);

      // Hit compare API via your hook (server should allow CORS for this)
      const result = await compareScenarios([data.scenario1, data.scenario2]);

      toast.success("Scenarios compared successfully!");

      // Save API response for CompareScenario page
      localStorage.setItem("comparisonData", JSON.stringify(result));

      // Save human-friendly names for header display
      const s1 =
        scenarios.find((s) => s.id === data.scenario1)?.name ?? "Scenario 1";
      const s2 =
        scenarios.find((s) => s.id === data.scenario2)?.name ?? "Scenario 2";
      localStorage.setItem("selectedScenarios", JSON.stringify([s1, s2]));

      // Navigate to comparison page
      navigate("/dashboard/apply-scenario/compare-scenarios");

      reset();
    } catch (error) {
      console.error("Error comparing scenarios:", error);
      // useScenarios hook should already toast on error; fallback toast here too:
      toast.error("Failed to compare scenarios.");
    } finally {
      setLoading(false);
    }
  };

  const onCancel = () => {
    reset();
    navigate(-1);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/30 backdrop-blur-sm flex justify-center items-center p-4">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full max-w-[484px] bg-white dark:bg-lightBlack rounded-2xl shadow-2xl relative"
      >
        {/* Close Button */}
        <Button
          type="button"
          onClick={onCancel}
          className="absolute right-5 top-5 w-6 h-6 flex items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
        >
          <X className="w-4 h-4 text-gray-400 hover:text-gray-600 dark:text-gray-500 dark:hover:text-gray-300" />
        </Button>

        {/* Content */}
        <div className="px-8 py-10">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-2">
              Compare Scenario
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Evaluate Property Paths—All In One View.
            </p>
          </div>

          {/* Form Fields */}
          <div className="space-y-5">
            {/* First Scenario */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Select Scenario
              </label>
              <Controller
                control={control}
                name="scenario1"
                rules={{ required: "Please select first scenario" }}
                render={({ field }) => (
                  <Select
                    onValueChange={field.onChange}
                    value={field.value}
                    disabled={loading}
                  >
                    <SelectTrigger className="w-full h-12 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-500 dark:text-gray-400 hover:border-gray-400 focus:border-primaryBrown focus:ring-1 focus:ring-primaryBrown transition-colors">
                      <SelectValue placeholder="Scenario #1" />
                    </SelectTrigger>
                    <SelectContent className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg">
                      {scenarios.map((scenario) => (
                        <SelectItem
                          key={scenario.id}
                          className="cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-900 dark:text-gray-100"
                          value={scenario.id}
                        >
                          {scenario.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
            </div>

            {/* Second Scenario */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Select Scenario
              </label>
              <Controller
                control={control}
                name="scenario2"
                rules={{ required: "Please select second scenario" }}
                render={({ field }) => (
                  <Select
                    onValueChange={field.onChange}
                    value={field.value}
                    disabled={loading || !selectedScenario1}
                  >
                    <SelectTrigger className="w-full h-12 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-500 dark:text-gray-400 hover:border-gray-400 focus:border-primaryBrown focus:ring-1 focus:ring-primaryBrown transition-colors">
                      <SelectValue placeholder="Scenario #2" />
                    </SelectTrigger>
                    <SelectContent className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg">
                      {availableScenariosForSecond.map((scenario) => (
                        <SelectItem
                          key={scenario.id}
                          className="cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-900 dark:text-gray-100"
                          value={scenario.id}
                        >
                          {scenario.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
            </div>
          </div>

          {/* Buttons */}
          <div className="flex gap-3 mt-8">
            <Button
              onClick={onCancel}
              variant="outline"
              type="button"
              disabled={isSubmitting || loading}
              className="flex-1 h-12 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg font-medium transition-colors"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isSubmitting || loading}
              className="flex-1 h-12 bg-[#A89483] hover:bg-[#978572] text-white rounded-lg font-medium transition-colors shadow-sm"
            >
              {isSubmitting || loading ? "Comparing..." : "Compare Scenario"}
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
};

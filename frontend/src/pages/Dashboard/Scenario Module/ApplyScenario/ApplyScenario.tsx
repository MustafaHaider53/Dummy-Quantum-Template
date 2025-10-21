import { Button } from "@/components/ui/button";
import dashboardIcons from "@/assets/dashboard/dashboardIcons";
import { EquityPosition } from "@/components/EquityPosition/EquityPosition";
import { PassiveIncome } from "@/components/PassiveIncome/PassiveIncome";
import { BorrowingCapacity } from "@/components/BorrowingCapacity/BorrowingCapacity";
import { MonthlySavings } from "@/components/MonthlySavings/MonthlySavings";
import { Controller, useForm } from "react-hook-form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useNavigate } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import {
  getPropertyListService,
  type PropertyRecord,
} from "@/services/portfolioServices";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";

interface ScenarioOption {
  id: string;
  name: string;
}

const parseCalculateResponse = (data: any) => {
  if (!data?.graph_data) return null;

  const graphData = data.graph_data;

  const transformToChartData = (apiData: {
    years: number[];
    values: number | number[];
  }) => {
    if (!apiData?.years) return [];

    const years = apiData.years;

    let values: number[] = [];
    if (typeof apiData.values === "number") {
      values = Array(years.length).fill(apiData.values);
    } else if (Array.isArray(apiData.values)) {
      values = apiData.values;
    }

    return years.map((year, index) => ({
      year,
      value: values[index] || 0,
    }));
  };

  return {
    equityPosition: transformToChartData(graphData.equity_position),
    passiveIncome: transformToChartData(graphData.passive_income),
    borrowingCapacity: transformToChartData(graphData.borrowing_capacity),
    monthlySavings: transformToChartData(graphData.monthly_savings),
  };
};

const BASE_URL = "https://dev.api.thequantumedge.com.au/api/v1";

const fetchScenarios = async (): Promise<ScenarioOption[]> => {
  const token =
    localStorage.getItem("authToken") || localStorage.getItem("token");
  const res = await fetch(`${BASE_URL}/scenarios`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
    },
  });

  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const json = await res.json();
  const list: any[] = Array.isArray(json)
    ? json
    : Array.isArray(json?.data)
    ? json.data
    : [];

  return list.map((s) => ({
    id: String(s.id ?? s.uuid ?? ""),
    name: String(s.name ?? s.title ?? "Scenario"),
  }));
};

export const ApplyScenario = () => {
  const navigate = useNavigate();
  const [scenarios, setScenarios] = useState<ScenarioOption[]>([]);
  const [properties, setProperties] = useState<PropertyRecord[]>([]);
  const [selectedProperties, setSelectedProperties] = useState<string[]>([]);
  const [useAllProperties, setUseAllProperties] = useState(true);
  const [graphsData, setGraphsData] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [loadingScenarios, setLoadingScenarios] = useState(true);
  const [loadingProperties, setLoadingProperties] = useState(true);

  const { control, watch } = useForm<{ scenario: string }>({
    defaultValues: { scenario: "" },
  });

  const selectedScenario = watch("scenario");
  const lastAppliedRef = useRef<{
    scenarioId: string;
    propertyIds: string[];
  } | null>(null);

  // Fetch scenarios
  const loadScenarios = async () => {
    try {
      setLoadingScenarios(true);
      const data = await fetchScenarios();
      setScenarios(data);
    } catch (error) {
      toast.error("Failed to load scenarios");
    } finally {
      setLoadingScenarios(false);
    }
  };

  useEffect(() => {
    loadScenarios();
  }, []);

  // Fetch properties
  useEffect(() => {
    setLoadingProperties(true);
    getPropertyListService()
      .then((list) => {
        if (list && list.length > 0) {
          setProperties(list);
          setSelectedProperties(list.map((p) => p.id!));
        }
      })
      .catch(() => toast.error("Failed to load properties"))
      .finally(() => setLoadingProperties(false));
  }, []);

  // Apply scenario when selected or properties change
  useEffect(() => {
    if (!selectedScenario || properties.length === 0) return;

    const propertyIdsToUse = useAllProperties
      ? properties.map((p) => p.id!)
      : selectedProperties;

    if (propertyIdsToUse.length === 0) return;

    const currentKey = JSON.stringify({
      scenarioId: selectedScenario,
      propertyIds: propertyIdsToUse.sort(),
    });
    const lastKey = lastAppliedRef.current
      ? JSON.stringify({
          scenarioId: lastAppliedRef.current.scenarioId,
          propertyIds: lastAppliedRef.current.propertyIds.sort(),
        })
      : null;

    if (currentKey === lastKey) return;

    lastAppliedRef.current = {
      scenarioId: selectedScenario,
      propertyIds: propertyIdsToUse,
    };
    applyScenario(selectedScenario, propertyIdsToUse);
  }, [selectedScenario, selectedProperties, useAllProperties, properties]);

  const applyScenario = async (scenarioId: string, propertyIds: string[]) => {
    if (propertyIds.length === 0) {
      toast.error("No properties selected");
      return;
    }

    try {
      setLoading(true);
      const token =
        localStorage.getItem("authToken") || localStorage.getItem("token");

      const url = `${BASE_URL}/scenarios/${scenarioId}/calculate/properties`;
      const body = { property_ids: propertyIds };

      const res = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token && { Authorization: `Bearer ${token}` }),
        },
        body: JSON.stringify(body),
      });

      if (!res.ok) {
        const errorText = await res.text();
        console.error("API Error Response:", errorText);
        throw new Error(`HTTP ${res.status}`);
      }

      const json = await res.json();
      console.log("API Success Response:", json);

      const parsedData = parseCalculateResponse(json);
      setGraphsData(parsedData);
      toast.success("Scenario applied!");
    } catch (error: any) {
      console.error("Apply Scenario Error:", error);
      toast.error("Failed to apply scenario");
    } finally {
      setLoading(false);
    }
  };

  const handlePropertyChange = (value: string) => {
    if (value === "__all__") {
      setUseAllProperties(true);
      setSelectedProperties(properties.map((p) => p.id!));
      return;
    }

    setUseAllProperties(false);
    const newSelected = [...selectedProperties];

    if (newSelected.includes(value)) {
      const filtered = newSelected.filter((id) => id !== value);
      setSelectedProperties(filtered);

      if (filtered.length === 0) {
        setUseAllProperties(true);
        setSelectedProperties(properties.map((p) => p.id!));
      }
    } else {
      newSelected.push(value);
      setSelectedProperties(newSelected);
    }
  };

  const handleCompare = () => {
    if (!selectedScenario) {
      toast.error("Please select a scenario");
      return;
    }

    navigate("compare-scenarios", {
      state: {
        selectedScenario,
        selectedProperties: useAllProperties
          ? properties.map((p) => p.id!)
          : selectedProperties,
      },
    });
  };

  const handleCreateScenario = async () => {
    navigate("create-scenario");
  };

  const shouldShowGraphs =
    graphsData !== null && selectedScenario && selectedProperties.length > 0;
  const showPlaceholder = !selectedScenario || selectedProperties.length === 0;

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="flex flex-col sm:flex-row justify-between sm:items-center mb-6 bg-white dark:bg-lightBlack rounded-md p-8">
        <div className="w-full">
          <h1 className="text-lg md:text-2xl font-semibold text-secondaryBlack dark:text-white">
            Select Scenario
          </h1>
          <div className="w-1/3 mt-2 md:w-1/2 lg:w-1/3">
            <Controller
              control={control}
              name="scenario"
              render={({ field }) => (
                <Select
                  onValueChange={field.onChange}
                  value={field.value}
                  disabled={loading || loadingScenarios}
                >
                  <SelectTrigger className="w-full py-3 sm:py-6 text-sm sm:text-base cursor-pointer rounded-lg text-primaryBrown border-primaryBrown dark:bg-lightBlack dark:hover:bg-upperBlack dark:text-white">
                    <SelectValue
                      placeholder={
                        loadingScenarios ? (
                          <div className="flex items-center gap-2">
                            <Loader2 className="h-4 w-4 animate-spin" />
                            Loading scenarios...
                          </div>
                        ) : (
                          "Select Scenario"
                        )
                      }
                    />
                  </SelectTrigger>
                  <SelectContent className="dark:bg-lightBlack">
                    {scenarios.map((scenario) => (
                      <SelectItem
                        key={scenario.id}
                        className="cursor-pointer text-sm sm:text-base text-primaryBrown focus:text-primaryBrown dark:text-white dark:focus:bg-upperBlack dark:hover:bg-upperBlack"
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

        <div className="gap-2 flex-wrap flex justify-end mt-4 sm:mt-0">
          <Button
            onClick={handleCompare}
            variant="default"
            disabled={!selectedScenario}
            className="bg-white dark:bg-lightBlack text-primaryBrown hover:text-primaryBrown cursor-pointer hover:bg-white/80 dark:hover:bg-upperBlack text-sm sm:text-base disabled:opacity-50"
          >
            <dashboardIcons.Compare /> Compare
          </Button>

          <Select
            onValueChange={handlePropertyChange}
            disabled={loading || loadingProperties}
          >
            <SelectTrigger className="bg-primaryBrown text-white hover:bg-primaryBrown/80 text-sm sm:text-base border-0 min-w-[180px]">
              <SelectValue
                placeholder={
                  loadingProperties ? (
                    <div className="flex items-center gap-2">
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Loading...
                    </div>
                  ) : (
                    <span className="text-white">Select Properties</span>
                  )
                }
              />
            </SelectTrigger>
            <SelectContent className="dark:bg-lightBlack max-h-[300px] overflow-y-auto">
              <SelectItem
                value="__all__"
                className="cursor-pointer text-sm font-semibold bg-gray-50 hover:bg-gray-100 dark:bg-upperBlack dark:hover:bg-upperBlack"
              >
                <div className="flex items-center gap-2">
                  {useAllProperties && (
                    <span className="text-primaryBrown font-bold">✓</span>
                  )}
                  <span className="text-primaryBrown dark:text-white font-bold">
                    All Properties ({properties.length})
                  </span>
                </div>
              </SelectItem>
              {properties.map((property) => (
                <SelectItem
                  key={property.id}
                  value={property.id!}
                  className="cursor-pointer text-sm hover:bg-gray-100 dark:hover:bg-upperBlack dark:text-white"
                >
                  <div className="flex items-center gap-2">
                    {!useAllProperties &&
                      selectedProperties.includes(property.id!) && (
                        <span className="text-primaryBrown font-bold">✓</span>
                      )}
                    <span>
                      {property.address ||
                        `Property ${property.id?.slice(0, 8)}`}
                    </span>
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Button
            onClick={handleCreateScenario}
            variant="default"
            className="bg-primaryBrown hover:text-white cursor-pointer hover:bg-primaryBrown/80 text-sm sm:text-base"
          >
            Add Scenario
          </Button>
        </div>
      </header>

      {loading && (
        <div className="flex justify-center items-center p-8">
          <div className="flex items-center gap-2 text-primaryBrown dark:text-white">
            <Loader2 className="h-6 w-6 animate-spin" />
            <span className="text-lg font-medium">Calculating scenario...</span>
          </div>
        </div>
      )}

      {/* Placeholder or Graphs */}
      {showPlaceholder && !loading ? (
        <div className="flex flex-col justify-center items-center h-96 bg-white dark:bg-lightBlack rounded-lg shadow-md">
          <div className="text-center p-8">
            <h3 className="text-xl font-semibold text-secondaryBlack dark:text-white mb-4">
              No Data to Display
            </h3>
            <p className="text-gray-500 dark:text-gray-400 text-base">
              Please select a scenario and at least one property to view the
              graphs
            </p>
          </div>
        </div>
      ) : shouldShowGraphs ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div>
            <h3 className="text-secondaryBlack dark:text-white font-semibold mb-2 text-base sm:text-lg">
              Equity Position
            </h3>
            <EquityPosition data={graphsData.equityPosition} />
          </div>
          <div>
            <h3 className="text-secondaryBlack dark:text-white font-semibold mb-2 text-base sm:text-lg">
              Passive Income
            </h3>
            <PassiveIncome data={graphsData.passiveIncome} />
          </div>
          <div>
            <h3 className="text-secondaryBlack dark:text-white font-semibold mb-2 text-base sm:text-lg">
              Borrowing Capacity
            </h3>
            <BorrowingCapacity data={graphsData.borrowingCapacity} />
          </div>
          <div>
            <h3 className="text-secondaryBlack dark:text-white font-semibold mb-2 text-base sm:text-lg">
              Monthly Savings
            </h3>
            <MonthlySavings data={graphsData.monthlySavings} />
          </div>
        </div>
      ) : null}
    </div>
  );
};

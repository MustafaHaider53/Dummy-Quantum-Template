import { ComparisonChart } from "@/components/ComparisonChart/ComparisonChart";
import { useState, useEffect } from "react";
import { toast } from "sonner";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import {
  getPropertyListService,
  type PropertyRecord,
} from "@/services/portfolioServices";

type ChartRow = { year: number; [label: string]: number };

interface ScenarioOption {
  id: string;
  name: string;
}

interface GraphData {
  equity_position: { years: number[]; values: number[] };
  passive_income: { years: number[]; values: number[] };
  borrowing_capacity: { years: number[]; values: number[] };
  monthly_savings: { years: number[]; values: number[] };
  property_value: { years: number[]; values: number[] };
}

interface CompareApiResponse {
  comparisons: Array<{
    scenario_id: string;
    scenario_name: string;
    graph_data: GraphData;
  }>;
}

const BASE_URL = "https://dev.api.thequantumedge.com.au/api/v1";

// Fetch scenarios with authorization
const fetchScenariosWithAuth = async (): Promise<ScenarioOption[]> => {
  const token =
    localStorage.getItem("authToken") || localStorage.getItem("token");

  const res = await fetch(`${BASE_URL}/scenarios`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
    },
  });

  if (!res.ok) throw new Error(`Scenarios HTTP ${res.status}`);
  const json = await res.json();
  return json.map((s: any) => ({
    id: String(s.id),
    name: String(s.name),
  }));
};

// Compare scenarios
const compareScenarios = async (
  scenarioIds: string[],
  propertyIds: string[]
): Promise<CompareApiResponse> => {
  const token =
    localStorage.getItem("authToken") || localStorage.getItem("token");

  const url = new URL(`${BASE_URL}/scenarios/compare`);
  scenarioIds.forEach((id) => url.searchParams.append("scenario_ids", id));

  const body = {
    scenario_ids: scenarioIds,
    property_ids: propertyIds,
  };

  const res = await fetch(url.toString(), {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const errorText = await res.text();
    throw new Error(`HTTP ${res.status}: ${errorText}`);
  }

  const json = await res.json();
  return json;
};

export const CompareScenario = () => {
  const [scenarios, setScenarios] = useState<ScenarioOption[]>([]);
  const [properties, setProperties] = useState<PropertyRecord[]>([]);
  const [selectedProperties, setSelectedProperties] = useState<string[]>([]);
  const [userSelectedProperties, setUserSelectedProperties] = useState(false);
  const [loading, setLoading] = useState(false);
  const [chartsData, setChartsData] = useState<{
    portfolioValue: ChartRow[];
    passiveIncome: ChartRow[];
    totalDebt: ChartRow[];
    cumulativePosition: ChartRow[];
  }>({
    portfolioValue: [],
    passiveIncome: [],
    totalDebt: [],
    cumulativePosition: [],
  });

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const scenariosList = await fetchScenariosWithAuth();
        if (mounted) setScenarios(scenariosList);
      } catch (err) {
        toast.error("Failed to load scenarios");
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const propertiesList = await getPropertyListService();
        if (mounted) {
          setProperties(propertiesList);
          if (!userSelectedProperties && propertiesList.length > 0) {
            const allPropertyIds = propertiesList.map((p) => p.id!);
            setSelectedProperties(allPropertyIds);
          }
        }
      } catch (err) {
        toast.error("Failed to load properties");
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    if (scenarios.length === 0 || selectedProperties.length === 0) return;

    if (!userSelectedProperties && chartsData.portfolioValue.length > 0) return;

    const allScenarioIds = scenarios.map((s) => s.id);
    void handleCompare(allScenarioIds, selectedProperties);
  }, [scenarios, selectedProperties]);

  const handlePropertyChange = (value: string) => {
    setUserSelectedProperties(true);
    const newSelected = [...selectedProperties];
    if (newSelected.includes(value)) {
      setSelectedProperties(newSelected.filter((id) => id !== value));
    } else {
      newSelected.push(value);
      setSelectedProperties(newSelected);
    }
  };

  const handleCompare = async (
    scenarioIds: string[],
    propertyIds: string[]
  ) => {
    if (scenarioIds.length === 0 || propertyIds.length === 0) return;

    try {
      setLoading(true);
      const result = await compareScenarios(scenarioIds, propertyIds);
      transformDataForCharts(result);
      toast.success("Comparison updated!");
    } catch (error) {
      toast.error("Comparison failed");
    } finally {
      setLoading(false);
    }
  };

  const transformDataForCharts = (apiData: CompareApiResponse) => {
    const comparisons = apiData.comparisons || [];
    if (comparisons.length === 0) {
      toast.error("No comparison data received");
      return;
    }

    const years = comparisons[0]?.graph_data?.equity_position?.years || [];

    const makeChartData = (metricKey: string) => {
      return years.map((year, yearIndex) => {
        const row: ChartRow = { year };
        comparisons.forEach((comparison) => {
          const metricData =
            comparison.graph_data[metricKey as keyof GraphData];

          if (metricData && Array.isArray(metricData.values)) {
            const value = metricData.values[yearIndex] || 0;
            const label = `${comparison.scenario_name}`;
            row[label] = value;
          }
        });
        return row;
      });
    };

    const newChartsData = {
      portfolioValue: makeChartData("property_value"),
      passiveIncome: makeChartData("passive_income"),
      totalDebt: makeChartData("borrowing_capacity"),
      cumulativePosition: makeChartData("monthly_savings"),
    };

    setChartsData(newChartsData);
  };

  return (
    <div className="min-h-screen bg-[#F5F5F5] p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold text-gray-900">
          Compare Scenarios
        </h1>
        <div className="flex gap-3">
          <Select onValueChange={handlePropertyChange} disabled={loading}>
            <SelectTrigger className="w-[200px] bg-[#A89483] text-white border-0 hover:bg-[#978572]">
              <SelectValue placeholder="Select Properties" />
            </SelectTrigger>
            <SelectContent className="bg-white max-h-[300px] overflow-y-auto">
              {properties.map((property) => (
                <SelectItem key={property.id} value={property.id!}>
                  <div className="flex items-center gap-2">
                    {selectedProperties.includes(property.id!) && (
                      <span className="text-green-600 font-bold">✓</span>
                    )}
                    <span>{property.address}</span>
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {selectedProperties.length > 0 && chartsData.portfolioValue.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ComparisonChart
            title="Portfolio Value"
            data={chartsData.portfolioValue}
          />
          <ComparisonChart
            title="Passive Income"
            data={chartsData.passiveIncome}
          />
          <ComparisonChart
            title="Borrowing Capacity"
            data={chartsData.totalDebt}
          />
          <ComparisonChart
            title="Monthly Savings"
            data={chartsData.cumulativePosition}
          />
        </div>
      ) : (
        <div className="flex justify-center items-center p-12">
          <p className="text-gray-500 text-lg">
            {loading
              ? "Loading comparison..."
              : "Please select properties to compare"}
          </p>
        </div>
      )}

      {loading && (
        <div className="fixed inset-0 bg-black/20 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 shadow-xl">
            <p className="text-gray-700 font-medium">
              Processing comparison...
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default CompareScenario;

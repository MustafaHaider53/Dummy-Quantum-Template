import { Button } from "@/components/ui/button";
import { PropertySearch } from "@/components/PropertySearch/PropertySearch";
import { PropertyDetails } from "@/components/PropertyDetails/PropertyDetails";
import { ValuationSummary } from "@/components/ValuationSummary/ValuationSummary";
import { ComparableSales } from "@/components/ComparableSales/ComparableSales";
import { FileInput } from "lucide-react";
import propertyImg from "../../../assets/dashboard/course.svg";
export const CMATool = () => {
  return (
    <div className="min-h-screen">
      <header className="flex flex-col sm:flex-row justify-between sm:items-center mb-6">
        <div className="w-full sm:w-auto">
          <h1 className="text-sm md:text-xl font-semibold text-secondaryBlack">
            Comparative Market Analysis (CMA)
          </h1>
          <p className="text-xs md:text-sm text-black/70">
            Get Accurate Property Valuations With AI-Powered{" "}
            <br className="hidden sm:block" /> Market Analysis
          </p>
        </div>
        <Button
          variant="default"
          className="bg-primaryBrown hover:text-white cursor-pointer hover:bg-primaryBrown/80 my-4 sm:my-0"
        >
          <FileInput /> Export Report
        </Button>
      </header>

      <PropertySearch />

      <div className="grid grid-cols-1 lg:grid-cols-[minmax(280px,1fr)_minmax(320px,2fr)] gap-6 mt-6">
        <PropertyDetails
          image={propertyImg}
          address="123 Main Street, Melbourne VIC 3000"
          bedrooms={3}
          bathrooms={2}
          landSize={720}
          buildSize={200}
          type="Townhouse"
          yearBuilt={2018}
        />
        <ValuationSummary />
      </div>

      <div className="mt-8">
        <ComparableSales />
      </div>
    </div>
  );
};

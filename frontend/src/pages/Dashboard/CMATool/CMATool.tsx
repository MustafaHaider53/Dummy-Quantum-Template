import { Button } from "@/components/ui/button";
import { PropertySearch } from "@/components/PropertySearch/PropertySearch";
import { PropertyDetails } from "@/components/PropertyDetails/PropertyDetails";
import { ValuationSummary } from "@/components/ValuationSummary/ValuationSummary";
import { ComparableSales } from "@/components/ComparableSales/ComparableSales";
import { FileInput } from "lucide-react";
import propertyImg from "../../../assets/dashboard/course.svg";
import { navIcons } from "@/assets/Navlinks/navlinksIcon";
import { useState } from "react";
import { CMAAI } from "@/modals/CMAAi/CMAAI";
import { DialogBox } from "@/components/Dialog/Dialog";
import dashboardIcons from "@/assets/dashboard/dashboardIcons";
export const CMATool = () => {
  const [aiAdivce, setAiAdvice] = useState(false);

  return (
    <div className="min-h-screen">
      <header className="flex flex-col sm:flex-row justify-between sm:items-center mb-6">
        <div className="w-full sm:w-auto">
          <h1 className="text-lg md:text-2xl font-semibold text-secondaryBlack dark:text-white">
            Comparative Market Analysis (CMA)
          </h1>
          <p className="text-xs md:text-sm text-dimSecondaryBlack dark:text-white">
            Get Accurate Property Valuations With AI-Powered Market Analysis
          </p>
        </div>
        <div className="gap-2 flex-wrap flex justify-end mt-4 sm:mt-0">
          <Button
            variant="default"
            className="bg-primaryBrown hover:text-white cursor-pointer hover:bg-primaryBrown/80 text-sm sm:text-base"
          >
            <FileInput /> Export Report
          </Button>
          <Button
            onClick={() => {
              setAiAdvice(true);
            }}
            variant="default"
            className="bg-primaryBrown hover:text-white cursor-pointer hover:bg-primaryBrown/80  text-sm sm:text-base"
          >
            <navIcons.AiAssistant /> Ask quantum edge AI
          </Button>
          <DialogBox
            title="Analyze with Quantum Edge AI"
            icon={<dashboardIcons.Complete />}
            isOpen={aiAdivce}
            showCloseButton={true}
            toggleButton={() => {
              setAiAdvice(false);
            }}
          >
            <CMAAI
              toggleButton={() => {
                setAiAdvice(false);
              }}
              property="42 Wallaby Way, Sydney NSW 2000"
            />
          </DialogBox>
        </div>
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

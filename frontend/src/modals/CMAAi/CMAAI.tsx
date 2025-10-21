import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

interface props {
  id?: string;
  property?: string;
  toggleButton?: () => void;
}
export const CMAAI = ({ id, property, toggleButton }: props) => {
  const navigate = useNavigate();
  return (
    <div>
      <p
        id={id}
        className="text-center text-xs sm:text-base text-dimSecondaryBlack dark:text-white"
      >
        {property}
      </p>
      <div className="flex flex-col md:flex-row gap-2 w-full mt-6">
        <Button
          type="button"
          onClick={() => {
            toggleButton?.();
          }}
          variant="outline"
          className="w-full md:w-1/2 text-sm sm:text-base border-primaryBrown text-primaryBrown hover:bg-primaryBrown/10 py-4 sm:py-6 rounded-xl cursor-pointer hover:text-primaryBrown dark:text-white dark:bg-transparent"
        >
          Cancel
        </Button>

        <Button
          onClick={() => {
            navigate("/dashboard/ai-assistant");
          }}
          type="button"
          className="w-full md:w-1/2 text-sm sm:text-base bg-primaryBrown hover:bg-primaryBrown/80 py-4 sm:py-6 rounded-xl cursor-pointer text-white "
        >
          Ask Quantum AI
        </Button>
      </div>
    </div>
  );
};

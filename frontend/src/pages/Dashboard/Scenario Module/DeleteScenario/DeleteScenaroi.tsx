import { Button } from "@/components/ui/button";
import { CircleX } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import { useScenarioStore } from "@/store/scenarioStore"; // Make sure the store exists

export const DeleteScenario = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  // Correctly reference removeScenario from the store
  const removeScenario = useScenarioStore((state) => state.removeScenario);

  const handleOnCancel = () => {
    navigate(-1); // Go back to the previous page
  };

  const handleOnDelete = () => {
    if (id) {
      // Call removeScenario function from the store
      removeScenario(id);
      // Redirect to the scenarios list page after deletion
      navigate("/dashboard/scenarios-list");
    }
  };

  return (
    <div className="fixed inset-0 z-[1500] w-screen h-screen bg-black/30 backdrop-blur-sm flex items-center justify-center">
      <div className="w-[360px] sm:w-[430px] shadow-lg py-6 px-4 bg-white dark:bg-lightBlack rounded-lg scale-75 sm:scale-80">
        <div className="relative flex justify-center items-center w-full">
          <h2 className="text-xl font-bold text-secondaryBlack dark:text-white">
            Are You Sure?
          </h2>
          <CircleX
            onClick={handleOnCancel}
            className="absolute right-0 text-primaryBrown w-8 h-8 cursor-pointer hover:text-primaryBrown/80 dark:text-white/50 dark:hover:text-white/40"
          />
        </div>
        <div className="border-b-1 border-black/10 my-2 w-full"></div>
        <div className="flex flex-col justify-center items-start gap-4">
          <p className="text-sm text-dimSecondaryBlack dark:text-white">
            Are you sure you want to delete this scenario?
          </p>
          <div className="w-full flex flex-col sm:flex-row justify-center items-center gap-2">
            <Button
              onClick={handleOnCancel}
              variant="outline"
              className="px-16 py-5 border-primaryBrown text-primaryBrown hover:bg-primaryBrown hover:text-white dark:text-white dark:bg-lightBlack cursor-pointer"
            >
              Cancel
            </Button>
            <Button
              onClick={handleOnDelete}
              className="px-16 py-5 bg-red-500 hover:bg-red-500/80 text-white font-semibold cursor-pointer"
            >
              Delete
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

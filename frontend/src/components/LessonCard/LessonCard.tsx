import React from "react";
import { Button } from "@/components/ui/button";
import { Youtube, Clock, Layers } from "lucide-react";
import clsx from "clsx";
import { type LessonData } from "../../constants/QuantumAcademy/CourseList";
import { useNavigate, useParams } from "react-router-dom";

export const LessonCard: React.FC<{ lesson: LessonData }> = ({ lesson }) => {
  const { title, description, duration, moduleInfo, status, isCurrent } =
    lesson;
  const navigate = useNavigate();
  const { courseId } = useParams();
  const handleResumeClick = () => {
    navigate(
      `/dashboard/academy/${courseId}/lesson-list/${encodeURIComponent(title)}`
    );
  };
  return (
    <div
      className={clsx(
        "rounded flex flex-col sm:flex-row justify-between items-between sm:items-center p-4 mb-3",
        isCurrent
          ? "bg-white shadow-md border dark:bg-darkBlack"
          : "bg-dimBrown/40 text-secondaryBlack dark:bg-lightBlack"
      )}
    >
      {/* Left Content */}
      <div className="flex gap-4 items-start">
        <Youtube className="size-16  text-gray-600 " />

        <div>
          <h4 className="text-sm sm:text-sm text-secondaryBlack dark:text-white font-medium">
            {title}
          </h4>
          <p className="text-xs mb-2 text-dimSecondaryBlack dark:text-white/80 ">
            {description}
          </p>

          <div className="text-xs flex gap-4 text-dimSecondaryBlack dark:text-white/80">
            <div className="flex items-center gap-1 text-[10px]">
              <Clock size={14} /> {duration}
            </div>
            <div className="flex items-center gap-1 text-[10px]">
              <Layers size={14} /> {moduleInfo}
            </div>
          </div>
        </div>
      </div>

      {/* Right Button */}
      {status === "completed" ? (
        <Button
          variant="secondary"
          className="bg-primaryBrown text-white cursor-default font-medium mt-2 sm:mt-0 "
          disabled
        >
          Completed
        </Button>
      ) : (
        <Button
          onClick={handleResumeClick}
          variant="outline"
          className="border-primaryBrown text-[#a08975] hover:bg-primaryBrown hover:text-white cursor-pointer font-medium mt-2 sm:mt-0 dark:text-white dark:bg-lightBlack"
        >
          Resume
        </Button>
      )}
    </div>
  );
};

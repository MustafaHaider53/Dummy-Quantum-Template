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
        "rounded flex justify-between items-center p-4 mb-3",
        isCurrent
          ? "bg-white shadow-md border"
          : "bg-dimBrown/40 text-secondaryBlack"
      )}
    >
      {/* Left Content */}
      <div className="flex gap-4 items-start">
        <Youtube className="size-16  text-gray-600 " />

        <div>
          <h4 className="text-sm font-semibold">{title}</h4>
          <p className="text-xs mb-2 text-gray-500 ">{description}</p>

          <div className="text-xs flex gap-4 text-gray-500">
            <div className="flex items-center gap-1">
              <Clock size={14} /> {duration}
            </div>
            <div className="flex items-center gap-1">
              <Layers size={14} /> {moduleInfo}
            </div>
          </div>
        </div>
      </div>

      {/* Right Button */}
      {status === "completed" ? (
        <Button
          variant="secondary"
          className="bg-[#a08975] text-white cursor-default"
          disabled
        >
          Completed
        </Button>
      ) : (
        <Button
          onClick={handleResumeClick}
          variant="outline"
          className="border-[#a08975] text-[#a08975] hover:bg-primaryBrown hover:text-white cursor-pointer"
        >
          Resume
        </Button>
      )}
    </div>
  );
};

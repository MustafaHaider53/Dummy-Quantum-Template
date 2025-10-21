import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import clsx from "clsx";
import { type CourseDataType } from "../../constants/QuantumAcademy/CourseList";

const levelColors: Record<CourseDataType["level"], string> = {
  Beginner: "bg-emerald-500",
  Intermediate: "bg-yellow-300 text-black",
  Advanced: "bg-red-500",
};
type CourseCardProps = {
  course: CourseDataType;
  /** Called when the user clicks “Continue/Unlock”. Receives the course title. */
  handleCardClick: (title: string, isLocked: boolean) => void;
};

export const CourseCard: React.FC<CourseCardProps> = ({
  course,
  handleCardClick,
}) => {
  const {
    title,
    level,
    image,
    description,
    totalModules,
    completedModules,
    isLocked,
    unlockText,
    actionText,
  } = course;

  const progressPercent = (completedModules / totalModules) * 100;

  return (
    <Card className="w-full max-w-sm shadow-sm">
      <CardContent className="p-4 space-y-3">
        {/* Badge */}
        <div className="flex justify-between items-start">
          <h3 className="text-sm font-semibold text-secondaryBlack">{title}</h3>
          <div
            className={clsx(
              "text-xs px-2 py-0.5 rounded-full text-white font-medium",
              levelColors[level]
            )}
          >
            {level}
          </div>
        </div>

        {/* Image */}
        <img
          src={image}
          alt={title}
          className="w-full h-36 object-cover rounded-md"
        />

        {/* Description */}
        <p className="text-xs text-gray-600">{description}</p>

        {/* Progress */}
        <div className="text-xs text-gray-500">
          Progress:{" "}
          <span className="font-medium">
            {completedModules}/{totalModules}
          </span>{" "}
          modules
        </div>
        <Progress value={progressPercent} />

        {/* Button */}
        <Button
          onClick={() => handleCardClick(title, isLocked)}
          variant={isLocked ? "outline" : "default"}
          className={clsx(
            "w-full my-2 px-3 py-2 min-h-[48px] cursor-pointer",
            "bg-primaryBrown text-white hover:bg-primaryBrown/80",
            "text-xs sm:text text-center break-words whitespace-normal",
            "flex items-center justify-center text-wrap",
            isLocked &&
              "bg-transparent text-primaryBrown border border-primaryBrown hover:bg-primaryBrown hover:text-white"
          )}
          disabled={false}
        >
          {isLocked ? unlockText : actionText}
        </Button>
      </CardContent>
    </Card>
  );
};

import { LessonCard } from "@/components/LessonCard/LessonCard";
import {  lessons } from "@/constants/QuantumAcademy/CourseList";



export const LessonList = () => {
  return (
    <div>
      <h2 className="text-lg sm:text-2xl font-semibold text-secondaryBlack mb-1">
        Property Fundamentals
      </h2>
      <p className="text-xs sm:text-sm text-dimSecondaryBlack mb-6">
        Continue Your Learning On Property Fundamentals To Unlock Market
        Analysis.
      </p>

      <div>
        {lessons.map((lesson, idx) => (
          <LessonCard key={idx} lesson={lesson} />
        ))}
      </div>
      
    </div>
  );
};

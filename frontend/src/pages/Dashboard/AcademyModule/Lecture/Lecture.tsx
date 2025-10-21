// src/pages/LessonDetailPage.tsx
import { useParams } from "react-router-dom";
import { lessons } from "@/constants/QuantumAcademy/CourseList";
import { LessonDetail } from "../../../../components/LessonDetail/LessonDetail";

export const Lecture = () => {
  const { title } = useParams<{ title: string }>();
  const lesson = lessons.find((l) => l.title === title);

  if (!lesson) {
    return <div className="text-red-500 p-4">Lesson not found.</div>;
  }

  return (
    <div>
      <LessonDetail lesson={lesson} />
    </div>
  );
};

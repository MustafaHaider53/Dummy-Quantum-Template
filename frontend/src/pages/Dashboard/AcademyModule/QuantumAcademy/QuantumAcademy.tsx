import { CourseCard } from "@/components/CourseCard/CourseCard";
import { courses } from "../../../../constants/QuantumAcademy/CourseList";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
export const QuantumAcademy = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const isLessonList =
    pathname.includes("/dashboard/academy/") &&
    pathname.includes("/lesson-list");

  const handleCardClick = (title: string, isLocked: boolean) => {
    if (isLocked) return;
    // Optional: create a URL-friendly slug
    const courseSlug = title.toLowerCase().replace(/\s+/g, "-");
    navigate(`/dashboard/academy/${courseSlug}/lesson-list`);
  };
  return (
    <div className="min-h-screen space-y-6">
      {!isLessonList && (
        <>
          <div className="w-full">
            <h2 className="text-lg sm:text-2xl font-semibold text-secondaryBlack dark:text-white">
              Quantum Academy
            </h2>
            <p className="text-xs sm:text-sm text-dimSecondaryBlack dark:text-white/80">
              Master property investment through interactive courses.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {courses.map((course, index) => (
              <CourseCard
                key={index}
                course={course}
                handleCardClick={handleCardClick}
              />
            ))}
          </div>
        </>
      )}
      <Outlet />
    </div>
  );
};

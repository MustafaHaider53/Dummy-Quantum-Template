import Skeleton from "react-loading-skeleton";
import { useTheme } from "../ThemeProvider/ThemeProvider";

export const SkeletonCard = () => {
  const { theme } = useTheme();
  const baseColor = theme === "dark" ? "#374151" : "#E5E7EB";
  const highlightColor = theme === "dark" ? "#4B5563" : "#F3F4F6";
  return (
    <div className="flex flex-col justify-between w-full mx-auto dark:bg-upperBlack bg-white rounded-2xl p-4">
      <Skeleton
        baseColor={baseColor}
        highlightColor={highlightColor}
        className="w-10 h-10 my-2 rounded-full"
      />
      <Skeleton
        baseColor={baseColor}
        highlightColor={highlightColor}
        className="h-6 w-32 my-2 "
      />
      <Skeleton
        baseColor={baseColor}
        highlightColor={highlightColor}
        className="h-4 w-24 my-2"
      />
      <div className="space-y-2 mt-4">
        <Skeleton
          baseColor={baseColor}
          highlightColor={highlightColor}
          className="h-3 w-full"
        />
        <Skeleton
          baseColor={baseColor}
          highlightColor={highlightColor}
          className="h-3 w-3/4"
        />
        <Skeleton
          baseColor={baseColor}
          highlightColor={highlightColor}
          className="h-3 w-2/3"
        />
      </div>
      <Skeleton
        baseColor={baseColor}
        highlightColor={highlightColor}
        className="h-6 w-20 mt-6"
      />
      <Skeleton
        baseColor={baseColor}
        highlightColor={highlightColor}
        className="h-12 w-full mt-8 rounded-xl"
      />
    </div>
  );
};

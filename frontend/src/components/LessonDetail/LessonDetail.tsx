import React from "react";
import { Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

import { type LessonData } from "../../constants/QuantumAcademy/CourseList";
import { Avatar, AvatarImage } from "../ui/avatar";

export const LessonDetail: React.FC<{ lesson: LessonData }> = ({ lesson }) => {
  const {
    title,
    subtitle,
    videoThumbnail,
    videoUrl, // <-- add this to your LessonData type if not present
    authors,
    rating,
    ratingCount,
    detail_description,
  } = lesson;

  return (
    <Card className="dark:bg-lightBlack dark:border-none">
      <CardContent className="px-6">
        {/* Title & Subtitle */}
        <div>
          <h1 className="text-lg sm:text-2xl text-secondaryBlack dark:text-white font-semibold">
            {title}
          </h1>
          <p className="text-xs sm:text-sm text-dimSecondaryBlack dark:text-white/80 mt-1">
            {subtitle}
          </p>
        </div>

        {/* Video */}
        <div className="mt-4 relative">
          <video
            className="w-full h-[320px] sm:h-[420px] object-cover rounded-md"
            poster={videoThumbnail}
            controls
          >
            <source src={videoUrl} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>

        {/* Authors & Rating */}
        <div className="flex flex-col sm:flex-row item-start sm:items-center justify-between mt-4">
          <div className="flex items-center gap-2 text-sm text-dimSecondaryBlack dark:text-white/80">
            <Avatar className="rounded-full w-12 h-12 sm:w-16 sm:h-16 dark:border border-white">
              <AvatarImage src="https://i.pravatar.cc/32?img=1" alt="profile" />
            </Avatar>

            <div className="flex flex-col sm:gap-2">
              <span className="text-xs sm:textsm text-dimSecondaryBlack dark:text-white/80 font-normal">
                Created by:
              </span>
              <span className="text-sm sm:text-base text-dimSecondaryBlack dark:text-white/80 font-medium">
                {authors.join(" • ")}
              </span>
            </div>
          </div>

          <div className="flex items-center justify-end gap-1 text-yellow-500 text-sm font-medium w-full sm:w-auto">
            <Star className="w-4 h-4 fill-yellow-500" />
            {rating.toFixed(1)}{" "}
            <span className="text-gray-500 dark:text-white/80 ml-1">
              ({ratingCount.toLocaleString()} Rating)
            </span>
          </div>
        </div>

        {/* Description */}
        <div className="mt-6">
          <h3 className="text-lg  sm:text-2xl font-semibold mb-2 text-secondaryBlack dark:text-white">
            Description
          </h3>
          <p className="text-xs sm:text-sm text-dimSecondaryBlack dark:text-white/80 leading-relaxed whitespace-pre-line">
            {detail_description}
          </p>
        </div>
      </CardContent>
    </Card>
  );
};

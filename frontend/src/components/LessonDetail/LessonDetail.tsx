import React from "react";
import { Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

import { type LessonData } from "../../constants/QuantumAcademy/CourseList";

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
    <Card>
      <CardContent className="px-6">
        {/* Title & Subtitle */}
        <div>
          <h1 className="text-2xl font-semibold">{title}</h1>
          <p className="text-sm text-gray-500 mt-1">{subtitle}</p>
        </div>

        {/* Video */}
        <div className="mt-4 relative">
          <video
            className="w-full h-[300px] object-cover rounded-md"
            poster={videoThumbnail}
            controls
          >
            <source src={videoUrl} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>

        {/* Authors & Rating */}
        <div className="flex items-center justify-between mt-4">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <img
              src="https://i.pravatar.cc/32?img=1"
              alt="Author"
              className="w-8 h-8 rounded-full"
            />
            <span className="font-medium">Created by:</span>
            <span>{authors.join(" • ")}</span>
          </div>

          <div className="flex items-center gap-1 text-yellow-500 text-sm font-medium">
            <Star className="w-4 h-4 fill-yellow-500" />
            {rating.toFixed(1)}{" "}
            <span className="text-gray-500 ml-1">
              ({ratingCount.toLocaleString()} Rating)
            </span>
          </div>
        </div>

        {/* Description */}
        <div className="mt-6">
          <h3 className="text-xl font-semibold mb-2">Description</h3>
          <p className="text-xs text-gray-700 leading-relaxed whitespace-pre-line">
            {detail_description}
          </p>
        </div>
      </CardContent>
    </Card>
  );
};

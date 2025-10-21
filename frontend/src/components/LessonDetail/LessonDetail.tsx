import React from "react";
import { Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

import { type LessonData } from "../../constants/QuantumAcademy/CourseList";

export const LessonDetail: React.FC<{ lesson: LessonData }> = ({ lesson }) => {
  const {
    title,
    subtitle,
    videoThumbnail,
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
          <img
            src={videoThumbnail}
            alt="Video thumbnail"
            className="w-full h-[300px] object-cover rounded-md"
          />
          <div className="absolute inset-0 flex justify-center items-center">
            <div className="w-16 h-16 bg-white/70 rounded-full flex justify-center items-center shadow-md cursor-pointer">
              <svg
                className="w-6 h-6 text-black"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
          </div>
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

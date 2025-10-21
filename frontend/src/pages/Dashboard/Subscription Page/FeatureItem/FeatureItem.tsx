import { Check, X } from "lucide-react";
import type { Feature } from "../types/types";

interface Props {
  feature: Feature;
}

export default function FeatureItem({ feature }: Props) {
  const [text, enabled] = feature;

  return (
    <li className="flex items-start gap-2 text-sm text-gray-600">
      {enabled ? (
        <Check className="w-4 h-4 shrink-0 text-green-500" />
      ) : (
        <X className="w-4 h-4 shrink-0 text-gray-300" />
      )}
      <span>{text}</span>
    </li>
  );
}

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { Plan } from "../types/types";
import { Check } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface Props {
  subsPlan: Plan;
}

export const PlanCard = ({ subsPlan }: Props) => {
  const navigate = useNavigate();
  const handleonClick = () => {
    navigate(`paymentform/${subsPlan.id}`);
  };
  return (
    <Card className="flex flex-col justify-between max-w-[360px] mx-auto dark:bg-upperBlack">
      <CardContent>
        <img src={subsPlan.logo} alt="#" className="w-10 h-10 my-2" />
        <h3 className="text-base  sm:text-xl font-semibold my-2 text-sharpBlack dark:text-white">
          {subsPlan.name}
        </h3>
        <p className="text-xs sm:text-sm font-semibold text-lightBlack dark:text-white  py-3">
          Whats Included :
        </p>
        <ul className="space-y-1 mb-4 px-2">
          {subsPlan.features.map((feature, index) => (
            <li
              key={index}
              className={`flex items-start gap-2 text-xs sm:text-sm font-medium text-primaryGray ${
                subsPlan.id === "basic"
                  ? "dark:text-white"
                  : "dark:text-white/80"
              }`}
            >
              <Check className="w-4 h-4 shrink-0 text-primaryBrown" />

              <span>{feature}</span>
            </li>
          ))}
        </ul>

        <p className="text-xl sm:text-2xl text-primaryBrown font-semibold mb-16">
          {subsPlan.price}{" "}
          <span className="text-xs sm:text-sm text-gray-500 dark:text-white/80">
            / Month
          </span>
        </p>

        <Button
          onClick={handleonClick}
          className={`w-full text-sm sm:text-base font-semibold py-5 cursor-pointer ${
            subsPlan.buttonText === "Get Started"
              ? "bg-primaryBrown hover:bg-primaryBrown/80"
              : "bg-transparent text-primaryBrown border border-primaryBrown hover:bg-primaryBrown/80 hover:text-white dark:text-white dark:border-white dark:hover:bg-white/20"
          }`}
        >
          {subsPlan.buttonText}
        </Button>
      </CardContent>
    </Card>
  );
};

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import FeatureItem from "../FeatureItem/FeatureItem";
import type { Plan } from "../types/types";

interface Props {
  plan: Plan;
  onSelect: (plan: Plan) => void;
}

export const PlanCard = ({ plan, onSelect }: Props) => {
  return (
    <Card className="flex flex-col justify-between ">
      <CardContent>
        <img src={plan.logo} alt="#" className="w-10 h-10 my-2"  />
        <h3 className="text-lg font-semibold my-2">{plan.name}</h3>
        <p className="text-xs py-3">Whats Included :</p>
        <ul className="space-y-1 mb-4 px-2">
          {plan.features.map((feature, index) => (
            <FeatureItem key={index} feature={feature} />
          ))}
        </ul>

        <p className="text-xl text-primaryBrown font-semibold mb-16">
          {plan.price} <span className="text-xs text-gray-500">/ Month</span>
        </p>

        <Button
          className={`w-full text-xs cursor-pointer ${
            plan.buttonText === "Get Started"
              ? "bg-primaryBrown hover:bg-primaryBrown/80"
              : "bg-transparent text-primaryBrown border border-primaryBrown hover:bg-primaryBrown hover:text-white"
          }`}
          onClick={() => onSelect(plan)}
        >
          {plan.buttonText}
        </Button>
      </CardContent>
    </Card>
  );
};

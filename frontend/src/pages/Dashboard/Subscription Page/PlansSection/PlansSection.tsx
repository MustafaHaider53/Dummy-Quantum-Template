import {PlanCard} from "../PlanCard/PlanCard";
import type { Plan } from "../types/types";

interface Props {
  plans: Plan[];
  onSelect: (plan: Plan) => void;
}

export const PlansSection = ({ plans, onSelect }: Props) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-2 max-w-4xl mx-auto">
      {plans.map((p) => (
        <PlanCard key={p.name} plan={p} onSelect={onSelect} />
      ))}
    </div>
  );
};

import { PlanCard } from "../PlanCard/PlanCard";
import { plans } from "@/constants/Subscription/Subscription";
import { useState } from "react";
import { FreeTrail } from "../FreeTrail/FreeTrail";

export const SubscriptionPlans = () => {
  const [showTrial, setShowTrial] = useState(true);

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 relative z-0">
        {plans.map((p) => (
          <PlanCard key={p.name} subsPlan={p} />
        ))}
      </div>

      {showTrial && (
        <div className="fixed inset-0 z-50">
          <FreeTrail onClose={() => setShowTrial(false)} />
        </div>
      )}
    </>
  );
};

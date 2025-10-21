import { PlanCard } from "../PlanCard/PlanCard";
import { useEffect, useState } from "react";
import { FreeTrail } from "@/modals/FreeTrail/FreeTrail";
import { usePayment } from "@/hooks/usePayment";
import { useProfile } from "../../Profile/useProfile";
import { DialogBox } from "@/components/Dialog/Dialog";
import { SkeletonCard } from "@/components/SkeletonCard/SkeletonCard";

export const SubscriptionPlans = () => {
  const { plans, subscription } = usePayment();
  const [trailModal, setTrailModal] = useState(false);
  const { userProfile } = useProfile();

  console.log(userProfile?.trial_used);
  useEffect(() => {
    if (userProfile && userProfile.trial_used === false) {
      setTrailModal(true);
    }
  }, [userProfile?.trial_used]);
  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2  gap-2 relative z-0">
        {(plans && subscription?.id) || subscription?.message ? (
          plans?.prices.map((plan, index) => (
            <PlanCard
              key={index}
              prices={plan}
              alreadySubscribedName={
                subscription && "plan" in subscription
                  ? subscription.plan.interval
                  : false
              }
              alreadySubscribedId={
                subscription && "plan" in subscription
                  ? subscription.plan.id
                  : false
              }
            />
          ))
        ) : (
          <>
            <SkeletonCard />
            <SkeletonCard />
          </>
        )}
      </div>

      <DialogBox
        isOpen={trailModal}
        showCloseButton={true}
        toggleButton={() => {
          setTrailModal(false);
        }}
      >
        <FreeTrail
          onClose={() => {
            setTrailModal(false);
          }}
        />
      </DialogBox>
    </>
  );
};

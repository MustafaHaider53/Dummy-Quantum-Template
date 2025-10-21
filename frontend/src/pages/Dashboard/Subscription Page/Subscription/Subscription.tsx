import { useState } from "react";
import UsersSlider from "../UsersSlider/UsersSlider";
import { PlansSection } from "../PlansSection/PlansSection";
import { PaymentForm } from "../PaymentForm/PaymentForm";
import type { Plan } from "../types/types";
import basic from "../../../../assets/Subscriptions/Basic.svg";
import premium from "../../../../assets/Subscriptions/Premium.svg";
import enterprise from "../../../../assets/Subscriptions/Enterprise.svg";
const plans: Plan[] = [
  {
    logo: basic,
    name: "BASIC (Free Plan)",
    price: "$0",
    buttonText: "Sign up for free",
    features: [
      ["Lorem ipsum dolor sit amet, consectetur adipiscing elit.", true],
      ["Generate 1 AI capsule in 2 month", false],
      ["Lorem ipsum dolor sit amet, consectetur adipiscing elit.", true],
      ["Lorem ipsum dolor sit amet, consectetur adipiscing elit.", false],
      ["Generate 1 AI capsule in 2 month", false],
      ["Lorem ipsum dolor sit amet, consectetur adipiscing elit.", false],
    ],
  },
  {
    logo: premium,
    name: "Premium",
    price: "$50",
    buttonText: "Get Started",
    features: [
      ["Lorem ipsum dolor sit amet, consectetur adipiscing elit.", true],
      ["Generate 1 AI capsule in 2 month", false],
      ["Lorem ipsum dolor sit amet, consectetur adipiscing elit.", true],
      ["Lorem ipsum dolor sit amet, consectetur adipiscing elit.", true],
      ["Generate 1 AI capsule in 2 month", false],
      ["Lorem ipsum dolor sit amet, consectetur adipiscing elit.", false],
    ],
  },
  {
    logo: enterprise,
    name: "Enterprise",
    price: "$990",
    buttonText: "Get Enterprise",
    features: [
      ["Lorem ipsum dolor sit amet, consectetur adipiscing elit.", true],
      ["Generate 1 AI capsule in 2 month", true],
      ["Lorem ipsum dolor sit amet, consectetur adipiscing elit.", true],
      ["Lorem ipsum dolor sit amet, consectetur adipiscing elit.", true],
      ["Generate 1 AI capsule in 2 month", true],
      ["Lorem ipsum dolor sit amet, consectetur adipiscing elit.", true],
    ],
  },
];

export const Subscription = () => {
  const [paymentType, setPaymentType] = useState<"monthly" | "yearly">(
    "monthly"
  );
  const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null);

  return (
    <div className="p-6 bg-white min-h-screen rounded-md space-y-10">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-sm font-semibold">
            Clear and Fair Prices for Everyone.
          </h2>
          <p className="text-gray-500 text-xs">
            Choose a plan that works best for you
          </p>
        </div>

        {/* Billing toggle */}
        <div className="flex bg-primaryBrown/20 rounded-md p-0.5">
          {(["monthly", "yearly"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setPaymentType(t)}
              className={`rounded-md px-3 py-2 cursor-pointer text-xs ${
                paymentType === t
                  ? "bg-primaryBrown text-white"
                  : "text-primaryBrown hover:bg-primaryBrown/70 hover:text-white"
              }`}
            >
              Pay {t}
            </button>
          ))}
        </div>
      </div>

      {/* BODY */}
      {selectedPlan ? (
        <PaymentForm
          planName={selectedPlan.name}
          onBack={() => setSelectedPlan(null)}
        />
      ) : (
        <>
          <UsersSlider defaultUsers={14} onChange={() => {}} />

          <PlansSection plans={plans} onSelect={(p) => setSelectedPlan(p)} />
        </>
      )}
    </div>
  );
};

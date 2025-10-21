import basic from "../../assets/Subscriptions/Basic.svg";
import premium from "../../assets/Subscriptions/Premium.svg";
import enterprise from "../../assets/Subscriptions/Premium.svg";
import type { Plan } from "@/pages/Dashboard/Subscription Page/types/types";
export const plans: Plan[] = [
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

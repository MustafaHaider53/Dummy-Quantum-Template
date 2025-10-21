import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import type { Price } from "@/services/payments";
import premium from "@/assets/Subscriptions/Premium.svg";
import { formatCentsToDollars } from "@/utils/helperfunctions";

interface Props {
  prices: Price;
  alreadySubscribedName: string | boolean;
  alreadySubscribedId: string | boolean;
}
export interface PlanPrice {
  id: string;
  unit_amount: number;
  recurring: {
    interval: string;
  };
  product: {
    name: string;
  };
  button_label?: string; // ✅ Add this line
}

export const PlanCard = ({
  prices,
  alreadySubscribedName,
  alreadySubscribedId,
}: Props) => {
  const navigate = useNavigate();

  const handleonClick = () => {
    navigate(`paymentform/${prices.id}`);
  };

  const getButtonText = () => {
    if (alreadySubscribedId === prices.id) return "Purchased";

    if (alreadySubscribedName === "month" && prices.product.name === "yearly")
      return "Upgrade";

    if (alreadySubscribedName === "year" && prices.product.name === "monthly")
      return "Downgrade";

    // ✅ Default to API's button_label or fallback
    return prices.button_label ?? "Get Started";
  };

  const buttonLabel = getButtonText();

  return (
    <Card className="flex flex-col justify-between w-full mx-auto dark:bg-upperBlack bg-white border border-primaryBrown">
      <CardContent>
        <img src={premium} alt="#" className="w-10 h-10 my-2" />

        <h3 className="text-base sm:text-xl font-semibold my-2 text-sharpBlack dark:text-white">
          {prices?.product.name
            ? prices.product.name.charAt(0).toUpperCase() +
              prices.product.name.slice(1)
            : ""}
        </h3>

        <p className="text-xl sm:text-2xl text-primaryBrown font-semibold mb-16">
          {formatCentsToDollars(prices?.unit_amount)}
          <span className="text-xs sm:text-sm text-gray-500 dark:text-white/80">
            /{prices.recurring.interval}
          </span>
        </p>

        <Button
          onClick={handleonClick}
          disabled={alreadySubscribedId === prices.id}
          className={`w-full text-sm sm:text-base font-semibold py-5 cursor-pointer ${
            buttonLabel === "Get Started"
              ? "bg-primaryBrown hover:bg-primaryBrown/80"
              : "bg-transparent text-primaryBrown border border-primaryBrown hover:bg-primaryBrown/80 hover:text-white dark:text-white dark:border-white dark:hover:bg-white/20"
          }`}
        >
          {buttonLabel}
        </Button>
      </CardContent>
    </Card>
  );
};

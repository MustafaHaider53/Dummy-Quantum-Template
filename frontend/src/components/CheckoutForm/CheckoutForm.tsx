import {
  useStripe,
  useElements,
  CardNumberElement,
  CardExpiryElement,
  CardCvcElement,
} from "@stripe/react-stripe-js";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import toast from "react-hot-toast";
import { usePayment } from "@/hooks/usePayment";
import { InputField } from "../InputField/InputField";
import visaIcon from "@/assets/Subscriptions/visa.svg";
import circles from "@/assets/Subscriptions/circles.svg";
import { Label } from "../ui/label";
import { formatCentsToDollars } from "@/utils/helperfunctions";
import { useNavigate } from "react-router-dom";

interface CheckoutFormProps {
  clientSecret: string;
  price_id?: string;
}

export const CheckoutForm = ({ clientSecret, price_id }: CheckoutFormProps) => {
  const { handleSubscription } = usePayment();
  const stripe = useStripe();
  const elements = useElements();
  const [loading, setLoading] = useState(false);
  const [couponCode, setCouponCode] = useState("");
  const navigate = useNavigate();

  const { previewSubscriptionState, previewSubscription, subscription } =
    usePayment();
  const isDark =
    typeof window !== "undefined" &&
    document.documentElement.classList.contains("dark");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    if (!stripe || !elements) return;

    const cardElement = elements.getElement(CardNumberElement);
    if (!cardElement) return;

    const { error, setupIntent } = await stripe.confirmCardSetup(clientSecret, {
      payment_method: {
        card: cardElement,
      },
    });

    if (error) {
      toast.error(error.message || "Card setup failed", {
        id: "cardSetupFailed",
      });
    } else if (setupIntent?.status === "succeeded" && price_id) {
      const payload = {
        price_id,
        payment_method: setupIntent.payment_method as string,
        ...(subscription?.id ? { cancel: false } : {}),
        ...(couponCode.trim() ? { code: couponCode.trim() } : {}),
      };
      handleSubscription(payload);
      setCouponCode("");
      elements.getElement(CardNumberElement)?.clear();
      elements.getElement(CardExpiryElement)?.clear();
      elements.getElement(CardCvcElement)?.clear();
      navigate("/dashboard");
    }

    setLoading(false);
  };
  useEffect(() => {
    const payload = {
      price_id: price_id!,
    };
    previewSubscription(payload);
  }, [price_id]);

  // Apply coupon
  const handleApplyCoupon = () => {
    if (!price_id) return;

    const payload: { price_id: string; code?: string } = { price_id };

    if (couponCode.trim()) {
      payload.code = couponCode.trim();
    }

    previewSubscription(payload);
  };
  const elementStyle = {
    base: {
      fontSize: "16px",
      color: isDark ? "#ffffff" : "#111827",
      "::placeholder": {
        color: isDark ? "#9ca3af" : "#6b7280",
      },
      iconColor: isDark ? "#ffffff" : "#111827",
    },
    invalid: {
      color: "#ef4444",
      iconColor: "#ef4444",
    },
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 w-full max-w-md">
      <div className="flex flex-col gap-2">
        {/* Card Number */}
        <div className="flex flex-col">
          <Label className="text-label  dark:text-white text-xs sm:text-base font-normal m-0 p-0">
            Card Number
          </Label>
          <div className="border dark:border-white p-3 rounded-lg dark:bg-upperBlack bg-white">
            <CardNumberElement options={{ style: elementStyle }} />
          </div>
        </div>

        <div className="flex items-center justify-end">
          <img src={visaIcon} alt="#" className="w-6 h-6" />
          <img src={circles} alt="#" className="w-6 h-6" />
        </div>
        {/* CVV and Expiry */}
        <div className="flex flex-col lg:flex-row py-1 items-start gap-2">
          {/* CVC */}
          <div className="flex flex-col w-full lg:w-1/2">
            <Label className="text-label  dark:text-white text-xs sm:text-base font-normal m-0 p-0">
              Security Code
            </Label>
            <div className="border dark:border-white p-3 rounded-lg dark:bg-upperBlack bg-white">
              <CardCvcElement options={{ style: elementStyle }} />
            </div>
          </div>
          {/* Expiry Date */}
          <div className="flex flex-col w-full lg:w-1/2">
            <Label className="text-label  dark:text-white text-xs sm:text-base font-normal m-0 p-0">
              Expiration date
            </Label>
            <div className="border dark:border-white p-3 rounded-lg dark:bg-upperBlack bg-white">
              <CardExpiryElement options={{ style: elementStyle }} />
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row py-1 items-center gap-2">
          <InputField
            label="Coupon code"
            placeholder="CVV"
            maxLength={15}
            value={couponCode}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setCouponCode(e.target.value)
            }
            className="bg-white border-0 rounded-md text-xs sm:text-sm text-secondaryBlack dark:bg-transparent dark:border  dark:border-white dark:text-white"
          />
          <Button
            type="button"
            disabled={!couponCode.trim()}
            onClick={handleApplyCoupon}
            className="bg-primaryBrown text-white text-xs sm:text-sm hover:bg-primaryBrown/80 cursor-pointer py-6 mt-5 w-full lg:w-auto"
          >
            Apply
          </Button>
        </div>
        {/* Totals */}
        <div className="text-xs  text-primaryGray dark:text-white space-y-3 my-2">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span className="">
              {formatCentsToDollars(previewSubscriptionState.subTotal)}
            </span>
          </div>
          <div className="flex justify-between">
            <span>Tax</span>
            <span className="">
              {formatCentsToDollars(previewSubscriptionState.tax)}
            </span>
          </div>
          <div className="flex justify-between text-xs sm:text-sm font-semibold  mt-2">
            <span className="text-sharpBlack dark:text-white">Total</span>
            <span className="text-primaryBrown">
              {formatCentsToDollars(previewSubscriptionState.total)}
            </span>
          </div>
        </div>
      </div>

      <div className="flex item-center gap-2"></div>
      <Button
        type="submit"
        className="w-full bg-primaryBrown hover:bg-primaryBrown/80 cursor-pointer py-6"
        disabled={!stripe || loading}
      >
        {loading ? "Processing..." : "Checkout"}
      </Button>
    </form>
  );
};

import logo from "../../../../assets/Subscriptions/Premium.svg";
import { plan } from "../../../../constants/Subscription/Subscription";
import { useNavigate } from "react-router-dom";
import { useParams } from "react-router-dom";
import { useEffect } from "react";
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import { usePayment } from "@/hooks/usePayment";
import { CheckoutForm } from "@/components/CheckoutForm/CheckoutForm";
import { SkeletonCard } from "@/components/SkeletonCard/SkeletonCard";
import { ArrowLeft } from "lucide-react";

export const PaymentForm = () => {
  const navigate = useNavigate();
  const { planName } = useParams();
  const { publish_key } = usePayment();
  const { id: priceId } = useParams<{ id: string }>();
  const { setupCard, clientSecret } = usePayment();

  useEffect(() => {
    setupCard();
  }, []);

  const stripePromise = loadStripe(publish_key);

  const plans = plan.find((plan) => plan.id === planName);

  const handleonBack = () => {
    navigate(-1);
  };

  return clientSecret && publish_key ? (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6  max-w-md sm:max-w-3xl mx-auto rounded-xl  bg-white dark:bg-lightBlack shadow-md overflow-hidden ">
      {/* LEFT SIDE */}
      <div className="bg-white dark:bg-lightBlack px-8 py-6">
        <div className="mb-4">
          <div className="w-10 h-10 mb-4 text-primaryBrown dark:text-white">
            {/* placeholder logo */}
            <img src={logo} alt="" className="w-10 h-10" />
          </div>
          <h3 className="text-base sm:text-xl font-semibold mb-2 text-sharpBlack dark:text-white">
            About the {plans?.name}
          </h3>
          <p className="text-primaryGray dark:text-white text-xs sm:text-sm mb-2 leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit sedip do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam, quis nostrud
          </p>
          <p className="text-primaryGray dark:text-white text-xs sm:text-sm mb-2 leading-relaxed">
            Vitae et leo duis ut diam consectetur adipiscing elit duis tristique
            sollicitudin nibh sit amet pellentesque diam volutpat commodo sed
            amet venenatis urna cursus eget nunc scelerisque cursus eget nunc
            scelerisque viverra mauris in odio pellentesque diam volutpat
            commodo sed egestas egestas fringilla.
          </p>
        </div>
      </div>

      {/* RIGHT SIDE */}

      <div className="bg-[#f3f1ef] dark:bg-upperBlack py-6 px-8 rounded-r-xl space-y-6 flex flex-col items-center justify-start min-h-screen p-4">
        <h2 className="text-xl font-semibold mb-6 text-secondaryBlack dark:text-white w-full">
          Payment Details
        </h2>

        <Elements stripe={stripePromise} options={{ clientSecret }}>
          <CheckoutForm clientSecret={clientSecret} price_id={priceId} />
        </Elements>

        <div className="flex items-end justify-start w-full">
          <button
            className="underline text-xs text-gray-400 cursor-pointer dark:text-white dark:hover:text-white/80 flex item-center"
            onClick={handleonBack}
          >
            <ArrowLeft size={16} /> Go Back
          </button>
        </div>
      </div>
    </div>
  ) : (
    <SkeletonCard />
  );
};

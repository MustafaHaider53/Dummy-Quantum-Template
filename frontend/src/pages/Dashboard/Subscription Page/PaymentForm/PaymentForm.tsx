import { Button } from "@/components/ui/button";
import visaIcon from "../../../../assets/Subscriptions/visa.svg";
import circles from "../../../../assets/Subscriptions/circles.svg";
import { AtSign, Check, CreditCard } from "lucide-react";
import logo from "../../../../assets/Subscriptions/Premium.svg";
import { InputField } from "@/components/InputField/InputField";
import { plans } from "../../../../constants/Subscription/Subscription";
import { useNavigate, useParams } from "react-router-dom";

export const PaymentForm = () => {
  const navigate = useNavigate();
  const { planName } = useParams();

  const plan = plans.find((plan) => plan.id === planName);
  console.log(plan);
  const handleonBack = () => {
    navigate(-1);
  };
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6  max-w-md sm:max-w-3xl mx-auto rounded-xl  bg-white dark:bg-lightBlack shadow-md overflow-hidden ">
      {/* LEFT SIDE */}
      <div className="bg-white dark:bg-lightBlack px-8 py-6">
        <div className="mb-4">
          <div className="w-10 h-10 mb-4 text-primaryBrown dark:text-white">
            {/* placeholder logo */}
            <img src={logo} alt="" className="w-10 h-10" />
          </div>
          <h3 className="text-base sm:text-xl font-semibold mb-2 text-sharpBlack dark:text-white">
            About the {plan?.name}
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

        <div>
          <h4 className="text-base sm:text-xl font-medium mb-2 text-sharpBlack dark:text-white">
            Features
          </h4>
          <ul className="space-y-2 text-xs text-primaryGray dark:text-white">
            {Array(4)
              .fill(0)
              .map((_, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2 text-primaryGray dark:text-white text-xs sm:text-sm"
                >
                  <Check className="w-4 h-4 text-primaryBrown mt-1" />
                  Lorem ipsum dolor sit amet, consectetur.
                </li>
              ))}
          </ul>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="bg-[#f3f1ef] dark:bg-upperBlack py-6 px-8 rounded-r-xl space-y-6">
        <div>
          <h3 className="text-xl sm:text-[27px]  font-semibold text-sharpBlack dark:text-white">
            Payment Details
          </h3>
        </div>
        <form action="submit">
          <div className="flex flex-col gap-2">
            {/* Email */}

            <InputField
              label="Email"
              placeholder="Enter your email"
              className="bg-white border-0 rounded-md text-xs sm:text-sm text-primaryGray dark:bg-transparent dark:border  dark:border-white dark:text-white "
            />

            <div className="flex items-center justify-end">
              <img src={visaIcon} alt="#" className="w-6 h-6" />
              <img src={circles} alt="#" className="w-6 h-6" />
            </div>
            {/* CVV and Expiry */}
            <div className="flex py-1 items-center gap-2">
              <InputField
                label="Security Code"
                placeholder="CVV"
                className="bg-white border-0 rounded-md text-xs sm:text-sm text-primaryGray dark:bg-transparent dark:border  dark:border-white dark:text-white"
              />
              <InputField
                label="Expiration date"
                placeholder="MM/YY"
                className="bg-white border-0 rounded-md text-xs sm:text-sm text-primaryGray dark:bg-transparent dark:border  dark:border-white dark:text-white"
              />
            </div>
            {/* Card Number */}

            <InputField
              label="Card Number"
              placeholder="      Card number"
              className="bg-white border-0 rounded-md text-xs sm:text-sm text-primaryGray dark:bg-transparent dark:border  dark:border-white dark:text-white "
            />

            <div className="flex py-1 items-center gap-2">
              <InputField
                label="Coupon code"
                placeholder="CVV"
                className="bg-white border-0 rounded-md text-xs sm:text-sm text-primaryGray dark:bg-transparent dark:border  dark:border-white dark:text-white"
              />
              <Button className="bg-primaryBrown text-white text-xs sm:text-sm hover:bg-primaryBrown/80 cursor-pointer py-6 mt-5">
                Apply
              </Button>
            </div>
          </div>

          {/* Totals */}
          <div className="text-xs  text-primaryGray dark:text-white space-y-1 my-2">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span className="">$20.00</span>
            </div>
            <div className="flex justify-between">
              <span>Tax (20%)</span>
              <span className="">$3.98</span>
            </div>
            <div className="flex justify-between text-xs sm:text-sm font-semibold  mt-2">
              <span className="text-sharpBlack dark:text-white">Total</span>
              <span className="text-primaryBrown">$23.98</span>
            </div>
          </div>

          <Button
            type="submit"
            className="w-full cursor-pointer bg-primaryBrown hover:bg-primaryBrown/80 text-sm sm:text-base text-white text-md rounded-md my-6 py-4 sm:py-6"
          >
            Checkout
          </Button>
        </form>
        <button
          className="underline text-xs text-gray-400 cursor-pointer dark:text-white dark:hover:text-white/80"
          onClick={handleonBack}
        >
          ← Go Back
        </button>
      </div>
    </div>
  );
};

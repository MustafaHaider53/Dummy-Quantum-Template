import { Button } from "@/components/ui/button";
import { AtSign, CreditCard } from "lucide-react";
import visaIcon from "../../../../assets/Subscriptions/visa.svg";
import circles from "../../../../assets/Subscriptions/circles.svg";
import { Check } from "lucide-react";
import logo from "../../../../assets/Subscriptions/Premium.svg";
import { InputField } from "@/components/InputField/InputField";

interface Props {
  planName: string;
  onBack: () => void;
}

export const PaymentForm = ({ planName, onBack }: Props) => {
  return (
    <div className="scale-90 grid md:grid-cols-2 gap-6 w-full max-w-3xl mx-auto rounded-xl  bg-white shadow-md overflow-hidden">
      {/* LEFT SIDE */}
      <div className="bg-white px-8 py-6">
        <div className="mb-4">
          <div className="w-10 h-10 mb-4 text-primaryBrown">
            {/* placeholder logo */}
            <img src={logo} alt="" className="w-10 h-10" />
          </div>
          <h3 className="text-sm font-semibold mb-2">About the {planName}</h3>
          <p className="text-gray-500 text-xs mb-2 leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit sedip do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam, quis nostrud
          </p>
          <p className="text-gray-500 text-xs leading-relaxed">
            Vitae et leo duis ut diam consectetur adipiscing elit duis tristique
            sollicitudin nibh sit amet pellentesque diam volutpat commodo sed
            amet venenatis urna cursus eget nunc scelerisque cursus eget nunc
            scelerisque viverra mauris in odio pellentesque diam volutpat
            commodo sed egestas egestas fringilla.
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold mb-2">Features</h4>
          <ul className="space-y-2 text-xs text-gray-600">
            {Array(4)
              .fill(0)
              .map((_, i) => (
                <li key={i} className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-primaryBrown mt-1" />
                  Lorem ipsum dolor sit amet, consectetur.
                </li>
              ))}
          </ul>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="bg-[#f3f1ef] py-6 px-8 rounded-r-xl space-y-6">
        <div>
          <h3 className="text-sm font-semibold">Payment Details</h3>
          <p className="text-gray-400 text-xs">
            Lorem ipsum dolor sit amet, adipiscing elit sedip do eiusmod.
          </p>
        </div>
        <form action="">
          <div className="flex flex-col gap-2">
            {/* Email */}
            <InputField
              label="Email"
              placeholder="Enter your email"
              className="bg-white border-0 rounded-md text-xs text-secondaryBlack"
            />

            {/* Card Number */}
            <InputField
              label="Card Number"
              placeholder="Card number"
              className="bg-white border-0 rounded-md text-xs text-secondaryBlack "
            />
            <div className="flex items-center justify-end">
              <img src={visaIcon} alt="#" className="w-6 h-6" />
              <img src={circles} alt="#" className="w-6 h-6" />
            </div>
          </div>

          {/* CVV and Expiry */}
          <div className="flex py-1 items-center gap-2">
            <InputField
              label="Security Code"
              placeholder="CVV"
              className="bg-white border-0 rounded-md text-xs text-secondaryBlack"
            />
            <InputField
              label="Expiration date"
              placeholder="MM/YY"
              className="bg-white border-0 rounded-md text-xs text-secondaryBlack"
            />
          </div>

          {/* Totals */}
          <div className="text-xs  text-gray-600 space-y-1">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span className="text-black">$20.00</span>
            </div>
            <div className="flex justify-between">
              <span>Tax (20%)</span>
              <span className="text-black">$3.98</span>
            </div>
            <div className="flex justify-between text-xs font-semibold text-black mt-2">
              <span>Total</span>
              <span>$23.98</span>
            </div>
          </div>

          <Button className="w-full cursor-pointer bg-[#a28a71] hover:bg-[#927c66] text-white text-md rounded-md my-6">
            Checkout
          </Button>
        </form>
        <button
          className="underline text-xs text-gray-400 cursor-pointer"
          onClick={onBack}
        >
          ← Go Back
        </button>
      </div>
    </div>
  );
};

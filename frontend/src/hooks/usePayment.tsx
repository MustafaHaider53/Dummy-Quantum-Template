import {
  createSubscriptionService,
  getPlansService,
  getSubscriptionService,
  setupCardService,
  type SubscriptionPayload,
  type StripeSubscription,
  type previewSubscriptionPayload,
  previewSubscriptionService,
} from "@/services/payments";
import { subscriptionsStore } from "@/store/subscriptionsStore";
import { useUserStore } from "@/store/userStore";
import { AxiosError } from "axios";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

export const usePayment = () => {
  const { plans, setPlans } = subscriptionsStore();
  const { userProfile, setProfileData } = useUserStore();
  const [loading, setLoading] = useState(false);
  const [publish_key, setPublish_key] = useState("");
  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [subscription, setSubscription] = useState<StripeSubscription>();
  const [previewSubscriptionState, setPreviewSubscriptionState] = useState({
    subTotal: 0,
    tax: 0,
    total: 0,
  });
  const getPlans = async () => {
    try {
      const response = await getPlansService();
      if (response) {
        setPlans(response);
        setPublish_key(response.publishable_key);
      } else {
        console.log("Internal Server Error");
      }
    } catch (error) {
      if (error instanceof AxiosError) {
        console.log(error);
      }
    }
  };
  const setupCard = async () => {
    try {
      setLoading(true);
      const response = await setupCardService();
      if (response) {
        setClientSecret(response.client_secret);
      } else {
        console.error("Setup card failed");
      }
    } catch (error) {
      if (error instanceof AxiosError) {
        console.error(error.response?.data || error.message);
      }
    } finally {
      setLoading(false);
    }
  };
  const getSubscription = async () => {
    try {
      const respone = await getSubscriptionService();
      if (respone) {
        setSubscription(respone);
      }
    } catch (error) {
      if (error instanceof AxiosError) {
        console.error(error.response?.data || error.message);
      }
    }
  };

  const handleSubscription = async (data: SubscriptionPayload) => {
    try {
      const response = await createSubscriptionService(data);
      if (response) {
        setProfileData({
          ...userProfile!,
          trial_used: true,
        });
        toast.success(response.message.join(", "), { id: "success" });

        getSubscription();
      }
    } catch (error) {
      if (error instanceof AxiosError) {
        console.error(error.response?.data || error.message);
        if (Array.isArray(error.response?.data)) {
          toast.error(error.response?.data.join(" "), { id: "failed" });
        } else {
          toast.error(error.response?.data?.message || "Something went wrong", {
            id: "failed",
          });
        }
      }
    }
  };

  const previewSubscription = async (data: previewSubscriptionPayload) => {
    try {
      const response = await previewSubscriptionService(data);
      if (response) {
        setPreviewSubscriptionState((prev) => ({
          ...prev,
          subTotal: response.subtotal,
          tax: response.total - response.total_excluding_tax,
          total: response.total,
        }));
        if (data.code) {
          toast.success("Coupon Applied", { id: "CouponApplied" });
        }
      }
    } catch (error) {
      if (error instanceof AxiosError) {
        console.error(error.response?.data || error.message);
        toast.error(error.response?.data.message, { id: "CouponFailed" });
      }
    }
  };
  useEffect(() => {
    getPlans();
    getSubscription();
  }, []);
  return {
    plans,
    setupCard,
    clientSecret,
    loading,
    handleSubscription,
    subscription,
    previewSubscription,
    previewSubscriptionState,
    publish_key,
  };
};

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  profile,
  type ProfileData,
} from "../../../validators/dashboard-validator";
import { useUserProfile } from "@/hooks/useUserProfile";
import { usePayment } from "@/hooks/usePayment";
import { useTheme } from "@/components/ThemeProvider/ThemeProvider";
import isEqual from "lodash/isEqual";
import { useNavigate } from "react-router-dom";
export const useProfile = () => {
  const { theme } = useTheme();
  const [editModal, setEditModal] = useState(false);
  const navigate = useNavigate();
  const { userProfile, editUser } = useUserProfile();
  const { subscription, handleSubscription } = usePayment();
  const [phone, setPhone] = useState("");
  const { register, handleSubmit, reset, setValue, formState } =
    useForm<ProfileData>({
      resolver: zodResolver(profile),
    });

  useEffect(() => {
    if (userProfile) {
      reset({
        first_name: userProfile?.first_name ?? "",
        last_name: userProfile?.last_name ?? "",
        email: userProfile.email,
        phone_number: userProfile.phone_number,
        active: userProfile.active,
      });
      setPhone(userProfile?.phone_number || "");
    }
  }, [userProfile, reset]);

  const onSubmit = (data: ProfileData) => {
    if (!userProfile) return;

    const original: ProfileData = {
      first_name: userProfile?.first_name ?? "",
      last_name: userProfile?.last_name ?? "",
      email: userProfile.email,
      phone_number: userProfile.phone_number,
      active: userProfile.active,
    };
    if (isEqual(original, data)) {
      return;
    }
    editUser(data);
  };
  const hanldeEditPassword = () => {
    setEditModal(true);
  };
  const handleOnCancel = () => {
    reset({
      first_name: userProfile?.first_name,
      last_name: userProfile?.last_name,
      email: userProfile?.email,
      phone_number: userProfile?.phone_number,
      active: userProfile?.active,
    });
    setPhone(userProfile?.phone_number || "");
  };
  const handleCancelSubscription = () => {
    handleSubscription({ cancel: true });
    navigate("/dashboard");
  };
  return {
    register,
    handleSubmit,
    reset,
    setValue,
    formState,
    handleOnCancel,
    hanldeEditPassword,
    onSubmit,
    phone,
    setPhone,
    userProfile,
    subscription,
    handleCancelSubscription,
    theme,
    editModal,
    setEditModal,
  };
};

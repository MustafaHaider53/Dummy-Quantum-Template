import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  profile,
  type ProfileData,
} from "../../../validators/dashboard-validator";
import { useUserProfile } from "@/hooks/useUserProfile";
import { useNavigate } from "react-router-dom";
export const useProfile = () => {
  const navigate = useNavigate();
  const { userProfile, editUser } = useUserProfile();
  const [phone, setPhone] = useState("");
  const { register, handleSubmit, reset, setValue, formState } =
    useForm<ProfileData>({
      resolver: zodResolver(profile),
    });

  useEffect(() => {
    if (userProfile) {
      reset({
        first_name: userProfile.first_name,
        last_name: userProfile.last_name,
        email: userProfile.email,
        phone_number: userProfile.phone_number,
        active: userProfile.active,
      });
      setPhone(userProfile?.phone_number || "");
    }
  }, [userProfile, reset]);

  const onSubmit = async (data: ProfileData) => {
    console.log("data updated:", data);
    try {
      await editUser(data);
    } catch {
      console.error("Something went wrong");
    }
  };
  const hanldeEditPassword = () => {
    navigate("set-password");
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
  };
};

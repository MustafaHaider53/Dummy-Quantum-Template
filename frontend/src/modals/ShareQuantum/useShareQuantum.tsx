import { useUserProfile } from "@/hooks/useUserProfile";
import {
  type shareQuantumData,
  shareQuantumSchema,
} from "@/validators/auth-validator";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { useForm } from "react-hook-form";

import type { props } from "./ShareQuantum";

export const useShareQuantum = ({ id, handleToggle }: props) => {
  const isEditMode = !!id;
  const { userProfile, linkedMembers, updateLinkedMembers, inviteMembers } =
    useUserProfile();

  const { register, handleSubmit, formState, setValue, watch, reset } =
    useForm<shareQuantumData>({
      resolver: zodResolver(shareQuantumSchema),
      mode: "onBlur",
      defaultValues: {
        email: "",
        role: "ADVISOR",
      },
    });
  useEffect(() => {
    if (isEditMode) {
      const matchedRol = linkedMembers.find((member) => member.id == id);

      reset({
        email: matchedRol?.user.email,
        role: matchedRol?.group === "ADVISOR" ? "ADVISOR" : "PARTNER",
      });
    }
  }, [id]);

  const onSubmit = (data: shareQuantumData) => {
    if (!isEditMode) {
      const paylaod = {
        ...data,
        email: data.email.toLowerCase(),
        tenant_id: userProfile?.tenant_id ?? "",
      };
      inviteMembers(paylaod);
      reset();
      handleToggle?.();
    } else {
      const payload = {
        group_id: id!,
        group: data.role,
      };
      updateLinkedMembers(payload);
      reset();
      handleToggle?.();
    }
  };

  return {
    register,
    handleSubmit,
    formState,
    setValue,
    watch,
    onSubmit,
    linkedMembers,
    reset,
  };
};

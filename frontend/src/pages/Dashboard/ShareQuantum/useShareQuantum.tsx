import { useUserProfile } from "@/hooks/useUserProfile";
import { inviteUser } from "@/services/authService";
import {
  type shareQuantumData,
  shareQuantumSchema,
} from "@/validators/auth-validator";
import { zodResolver } from "@hookform/resolvers/zod";
import { AxiosError } from "axios";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

export const useShareQuantum = () => {
  const { userProfile } = useUserProfile();
  const navigate = useNavigate();
  const { register, handleSubmit, formState, setValue, watch, reset } =
    useForm<shareQuantumData>({
      resolver: zodResolver(shareQuantumSchema),
      mode: "onBlur",
      defaultValues: {
        email: "",
        role: "ADVISOR",
      },
    });
  const onSubmit = async (data: shareQuantumData) => {
    try {
      const paylaod = {
        ...data,
        email: data.email.toLowerCase(),
        tenant_id: userProfile?.tenant_id ?? "",
      };
      const response = await inviteUser(paylaod);
      if (response) {
        toast.success(response?.message);
        reset();
        navigate("/dashboard");
      } else {
        toast.error("Invalid response from server. Please try again.");
      }
    } catch (error: unknown) {
      console.error("Invite Error: ", error);
      if (error instanceof AxiosError) {
        toast.error(
          error.response?.data?.message ||
            "Invitation failed. Please try again."
        );
      }
    }
  };

  const handleCancel = () => {
    navigate(-1);
  };
  return {
    register,
    handleSubmit,
    formState,
    setValue,
    watch,
    onSubmit,
    handleCancel,
  };
};

import { useEffect } from "react";
import {
  getProfile,
  updateProfile,
  type updateProfileRequest,
} from "@/services/userService";
import { useUserStore } from "@/store/userStore";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { AxiosError } from "axios";
import {
  getInviteRoles,
  switchAccount,
  type switchAccountPayload,
} from "@/services/authService";

export const useUserProfile = () => {
  const {
    userProfile,
    setProfileData,
    clearProfile,
    delegatedAccess,
    setDelegatedAccess,
  } = useUserStore();
  const navigate = useNavigate();

  const fetchUser = async () => {
    try {
      const response = await getProfile();
      if (response) {
        const { message, ...user } = response;

        setProfileData(user);

        console.log("Profile data loaded");
      } else {
        console.log("No response data received");
      }
    } catch (error: unknown) {
      console.error("Profile fetch error:", error);
      if (error instanceof AxiosError) {
        toast.error(
          error.response?.data?.message ||
            "Failed to load user profile. Please login again."
        );
        clearProfile();
        localStorage.removeItem("authToken");
        navigate("/login");
      }
    }
  };

  const editUser = async (data: updateProfileRequest) => {
    try {
      const response = await updateProfile(data);
      if (response) {
        const { message, ...user } = response;
        setProfileData(user);
        console.log("User profile updated");
        toast.success(response.message || "Profile updated successfully");
      } else {
        console.log("Profile update error");
      }
    } catch (error: unknown) {
      console.error("Update error:", error);
      if (error instanceof AxiosError) {
        toast.error(
          error?.response?.data?.message || "Failed to update profile"
        );
      }
    }
  };

  const getRoles = async () => {
    try {
      const response = await getInviteRoles();
      if (response) {
        setDelegatedAccess(response.items);
      } else {
        console.log("Internal Server Error");
      }
    } catch (error: unknown) {
      console.error(error);
      if (error instanceof AxiosError) {
        console.error(error?.response?.data?.message);
      }
    }
  };

  const visitPortal = async (data: switchAccountPayload) => {
    try {
      const response = await switchAccount(data);
      if (response) {
        const newToken = response.token;
        localStorage.setItem("authToken", newToken);

        toast.success("Portal access granted successfully");
        navigate("/dashboard");
        clearProfile();
        await fetchUser();
      }
    } catch (error: unknown) {
      console.error("Portal access error:", error);
      if (error instanceof AxiosError) {
        toast.error(
          error?.response?.data?.message || "Failed to access portal"
        );
      }
    }
  };

  useEffect(() => {
    if (!userProfile) {
      fetchUser();
      getRoles();
    }
  }, []);

  return {
    userProfile,
    fetchUser,
    editUser,
    clearProfile,
    delegatedAccess,
    visitPortal,
  };
};

import { useEffect } from "react";
import {
  getProfile,
  updateProfile,
  type updateProfileRequest,
} from "@/services/userService";
import { useUserStore } from "@/store/userStore";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import axios, { AxiosError } from "axios";

export const useUserProfile = () => {
  const { userProfile, setProfileData, clearProfile } = useUserStore();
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

  useEffect(() => {
    if (!userProfile) {
      fetchUser();
    }
  }, []);

  return {
    userProfile,
    fetchUser,
    editUser,
    clearProfile,
  };
};

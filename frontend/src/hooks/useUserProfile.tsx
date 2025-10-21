import { useEffect } from "react";
import {
  getProfile,
  updateProfile,
  type updateProfileRequest,
} from "@/services/userService";
import { useUserStore } from "@/store/userStore";
import toast from "react-hot-toast";

export const useUserProfile = () => {
  const { userProfile, setProfileData } = useUserStore();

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
    } catch (error: any) {
      console.error("Profile fetch error:", error);
      toast.error("Failed to fetch user profile");
    }
  };

  const editUser = async (data: updateProfileRequest) => {
    try {
      const response = await updateProfile(data);
      if (response) {
        const { message, ...user } = response;
        setProfileData(user);
        console.log("User profile updated");
        toast.success("Profile updated successfully");
      } else {
        console.log("Profile update error");
      }
    } catch (error) {
      console.error("Update error:", error);
      toast.error("Failed to update profile");
    }
  };

  useEffect(() => {
    if (!userProfile) {
      fetchUser();
    }
  }, [userProfile]);

  return {
    userProfile,
    fetchUser,
    editUser,
  };
};

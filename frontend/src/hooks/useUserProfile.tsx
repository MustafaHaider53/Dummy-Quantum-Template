import { useEffect, useState } from "react";
import {
  changePassword,
  getProfile,
  updateProfile,
  type changePasswordPayload,
  type updateProfileRequest,
} from "@/services/userService";
import { useUserStore } from "@/store/userStore";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { AxiosError } from "axios";
import {
  deleteMemebersService,
  updateMemberService,
  getMembersService,
  getInviteRoles,
  switchAccount,
  type deleteMemeberPaylaod,
  type switchAccountPayload,
  type updateMemeberPayload,
  inviteMemberService,
  type inviteMemberPayload,
} from "@/services/authService";

export const useUserProfile = () => {
  const [pagination, setPagination] = useState({
    total: 0,
    page: 1,
    pages: 0,
    per_page: 10,
  });

  const {
    userProfile,
    linkedMembers,
    setProfileData,
    clearProfile,
    delegatedAccess,
    setDelegatedAccess,
    setLinkedMembers,
    deleteLinkedMember,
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
        toast.dismiss();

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

        toast.dismiss();
        toast.success(response.message || "Profile updated successfully");

        console.log("User profile updated");
      } else {
        console.log("Profile update error");
      }
    } catch (error: unknown) {
      console.error("Update error:", error);

      toast.dismiss();
      if (error instanceof AxiosError) {
        toast.error(
          error?.response?.data?.message || "Failed to update profile"
        );
      }
    }
  };

  const getRoles = async ({
    currentPage,
    perPage,
  }: {
    currentPage: number;
    perPage: number;
  }) => {
    try {
      const response = await getInviteRoles({ currentPage, per_page: perPage });
      if (response) {
        setPagination({
          total: response.total,
          page: currentPage,
          pages: response.pages,
          per_page: response.per_page,
        });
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
        toast.dismiss();

        toast.success("Portal access granted successfully");
        navigate("/dashboard");
        clearProfile();
        await fetchUser();
      }
    } catch (error: unknown) {
      console.error("Portal access error:", error);
      toast.dismiss();

      if (error instanceof AxiosError) {
        toast.error(
          error?.response?.data?.message || "Failed to access portal"
        );
      }
    }
  };
  const inviteMembers = async (payload: inviteMemberPayload) => {
    try {
      const response = await inviteMemberService(payload);
      if (response) {
        toast.dismiss();

        toast.success(response?.message);
        getLinkedMembers();
      } else {
        toast.dismiss();

        toast.error("Invalid response from server. Please try again.");
      }
    } catch (error: unknown) {
      console.error("Invite Error: ", error);
      toast.dismiss();

      if (error instanceof AxiosError) {
        toast.error(
          error.response?.data?.message ||
            "Invitation failed. Please try again."
        );
      }
    }
  };

  const getLinkedMembers = async () => {
    try {
      const response = await getMembersService();
      if (response) {
        setLinkedMembers(response.items);
      }
    } catch (error: unknown) {
      console.error(error);
      toast.dismiss();

      if (error instanceof AxiosError) {
        toast.error(error?.response?.data?.message);
      }
    }
  };
  const deleteLinkedMembers = async (paylaod: deleteMemeberPaylaod) => {
    try {
      const response = await deleteMemebersService(paylaod);
      if (response) {
        deleteLinkedMember(paylaod.group_id);
        toast.dismiss();

        toast.success(response.message);
        getLinkedMembers();
      } else {
        toast.dismiss();

        toast.error("Something went wrong,Please try Again.");
      }
    } catch (error: unknown) {
      console.error(error);
      toast.dismiss();

      if (error instanceof AxiosError) {
        toast.error(error?.response?.data?.message);
      }
    }
  };
  const updateLinkedMembers = async (payload: updateMemeberPayload) => {
    try {
      const response = await updateMemberService(payload);
      if (response) {
        toast.dismiss();

        toast.success(response.message);
        getLinkedMembers();
      } else {
        toast.error("Something went wrong,Please try Again.");
      }
    } catch (error: unknown) {
      console.error(error);
      toast.dismiss();

      if (error instanceof AxiosError) {
        toast.error(error?.response?.data?.message);
      }
    }
  };

  const changePasswordService = async (payload: changePasswordPayload) => {
    try {
      const response = await changePassword(payload);
      if (response) {
        toast.dismiss();
        toast.success(response.message);
      } else {
        toast.error("Something went wrong,Please try Again.");
      }
    } catch (error) {
      console.error(error);
      toast.dismiss();
      if (error instanceof AxiosError) {
        toast.error(error?.response?.data?.message);
      }
    }
  };
  useEffect(() => {
    if (!userProfile) {
      fetchUser();
      getLinkedMembers();
    }
  }, []);
  useEffect(() => {
    getRoles({ currentPage: pagination.page, perPage: pagination.per_page });
  }, [pagination.page]);

  return {
    userProfile,
    fetchUser,
    editUser,
    clearProfile,
    delegatedAccess,
    visitPortal,
    pagination,
    setPagination,
    linkedMembers,
    inviteMembers,
    deleteLinkedMembers,
    updateLinkedMembers,
    changePasswordService,
  };
};

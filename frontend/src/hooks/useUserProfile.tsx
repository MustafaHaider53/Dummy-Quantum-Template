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
import { getUserRole, isGuestMode } from "@/utils/roleHelper";

export const useUserProfile = () => {
  const [pagination, setPagination] = useState({
    total: 0,
    page: 1,
    pages: 0,
    per_page: 3, // Show 3 items per page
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
    setCurrentRole,
  } = useUserStore();

  const navigate = useNavigate();

  const fetchUser = async () => {
    try {
      const response = await getProfile();
      if (response) {
        const { message, ...user } = response;
        setProfileData(user);

        // Set role based on current state
        const currentRole = getUserRole();
        setCurrentRole(currentRole);
      }
    } catch (error: unknown) {
      if (error instanceof AxiosError) {
        toast.dismiss();
        toast.error(
          error.response?.data?.message ||
            "Failed to load user profile. Please login again."
        );
        clearProfile();
        localStorage.removeItem("authToken");
        localStorage.removeItem("delegatedAccess");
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

  // Get delegated access - shows portals based on role
  const getRoles = async () => {
    try {
      const currentRole = getUserRole();

      let response;

      // For ADMIN: Get list of users they invited
      // For GUEST (ADVISOR/PARTNER): Get list of portals they have access to
      if (currentRole === "ADMIN") {
        // ADMIN doesn't support pagination in API, get all
        response = await getMembersService();
      } else {
        // GUEST supports pagination
        response = await getInviteRoles({
          currentPage: pagination.page,
          per_page: pagination.per_page,
        });
      }

      if (response) {
        const items = response.items || [];

        if (items.length === 0) {
          setDelegatedAccess([]);
          setPagination({
            total: 0,
            page: 1,
            pages: 0,
            per_page: pagination.per_page,
          });
          return;
        }

        const currentUserEmail = userProfile?.email?.toLowerCase();
        let filtered: any[] = [];

        if (currentRole === "ADMIN") {
          // ADMIN VIEW: Show users they invited (ADVISOR/PARTNER only)
          filtered = items.filter((item: any) => {
            const isGuestRole =
              item.group === "ADVISOR" || item.group === "PARTNER";
            const guestEmail = item.user?.email?.toLowerCase();
            const isNotSelf = guestEmail !== currentUserEmail;
            return isGuestRole && isNotSelf;
          });

          // Manual pagination for ADMIN since API doesn't support it
          const startIndex = (pagination.page - 1) * pagination.per_page;
          const endIndex = startIndex + pagination.per_page;
          const totalPages = Math.ceil(filtered.length / pagination.per_page);

          // Update pagination with filtered results
          setPagination({
            total: filtered.length,
            page: pagination.page,
            pages: totalPages,
            per_page: pagination.per_page,
          });

          // Slice for current page
          filtered = filtered.slice(startIndex, endIndex);
        } else {
          // GUEST VIEW: Show portals where they are invited
          filtered = items.filter((item: any) => {
            const tenantEmail = item.tenant?.user?.email?.toLowerCase();
            const isNotOwnPortal = tenantEmail !== currentUserEmail;
            const isGuestRole =
              item.group === "ADVISOR" || item.group === "PARTNER";
            return isNotOwnPortal && isGuestRole;
          });

          // Update pagination from API response
          if (response.total !== undefined) {
            setPagination({
              total: response.total,
              page: response.page || pagination.page,
              pages: response.pages || 1,
              per_page: response.per_page || pagination.per_page,
            });
          }
        }

        setDelegatedAccess(filtered);
      } else {
        setDelegatedAccess([]);
      }
    } catch (error: unknown) {
      if (error instanceof AxiosError) {
        console.error("API Error:", error?.response?.data?.message);
      }
      setDelegatedAccess([]);
    }
  };

  const visitPortal = async (data: switchAccountPayload) => {
    try {
      const response = await switchAccount(data);

      if (response && response.token) {
        const newToken = response.token;
        localStorage.setItem("authToken", newToken);

        const selectedAccess = delegatedAccess.find(
          (access) => access.id === data.group_id
        );

        if (selectedAccess) {
          const newRole = selectedAccess.group as "ADVISOR" | "PARTNER";
          setCurrentRole(newRole);

          localStorage.setItem(
            "delegatedAccess",
            JSON.stringify({ currentRole: newRole })
          );
        } else {
          console.warn("⚠️ Could not find selected access in list");
        }

        toast.dismiss();
        toast.success("Switching to portal...");

        clearProfile();
        navigate("/dashboard");

        setTimeout(() => {
          window.location.reload();
        }, 100);
      } else {
        console.error("❌ No token received in response:", response);
        toast.error("Failed to switch portal - no token received");
      }
    } catch (error: unknown) {
      console.error("❌ Portal access error:", error);
      toast.dismiss();
      if (error instanceof AxiosError) {
        const errorMessage =
          error.response?.data?.message ||
          error.response?.data?.detail ||
          error.message ||
          "Failed to access portal";
        toast.error(errorMessage);
      } else {
        toast.error("An unexpected error occurred");
      }
    }
  };

  const inviteMembers = async (payload: inviteMemberPayload) => {
    try {
      const response = await inviteMemberService(payload);
      if (response) {
        toast.dismiss();
        toast.success(response?.message || "Invitation sent successfully");
        await getLinkedMembers();
        await getRoles();
      } else {
        toast.dismiss();
        toast.error("Invalid response from server. Please try again.");
      }
    } catch (error: unknown) {
      console.error("Invite Error: ", error);
      toast.dismiss();
      if (error instanceof AxiosError) {
        const errorMsg =
          error.response?.data?.message ||
          "Invitation failed. Please try again.";
        toast.error(errorMsg);
        await getRoles();
      }
    }
  };

  const getLinkedMembers = async () => {
    try {
      const response = await getMembersService();
      if (response) {
        console.log("👥 Linked members loaded:", response.items?.length || 0);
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

  const deleteLinkedMembers = async (payload: deleteMemeberPaylaod) => {
    try {
      const response = await deleteMemebersService(payload);
      if (response) {
        deleteLinkedMember(payload.group_id);
        toast.dismiss();
        toast.success(response.message);
        await getLinkedMembers();
        await getRoles();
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
        await getLinkedMembers();
        await getRoles();
      }
    } catch (error: unknown) {
      console.error(error);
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

  const backToOwnPortal = async () => {
    console.log("🔙 Returning to own portal...");

    try {
      localStorage.removeItem("delegatedAccess");
      localStorage.removeItem("authToken");
      clearProfile();

      toast.success("Logged out from guest portal");
      navigate("/login");

      setTimeout(() => {
        window.location.reload();
      }, 100);
    } catch (error) {
      console.error("Error returning to own portal:", error);
      toast.error("Failed to return to own portal");
    }
  };

  useEffect(() => {
    if (!userProfile) {
      console.log("🔥 Fetching user profile...");
      fetchUser();
      getLinkedMembers();
    } else {
      console.log(userProfile.email);
    }
  }, []);

  // Watch for pagination changes
  useEffect(() => {
    if (userProfile) {
      console.log("📄 Pagination changed, refetching data...", {
        page: pagination.page,
        perPage: pagination.per_page,
      });
      getRoles();
    }
  }, [pagination.page, pagination.per_page, userProfile]);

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
    backToOwnPortal,
  };
};

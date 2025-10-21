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

        console.log("✅ Profile loaded:", user.email, "Role:", currentRole);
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
      console.log("🔄 Fetching delegated access, current role:", currentRole);

      // For ADMIN: Get list of users they invited (using getMembersService)
      // For GUEST (ADVISOR/PARTNER): Get list of portals they have access to (using getInviteRoles)
      const response =
        currentRole === "ADMIN"
          ? await getMembersService()
          : await getInviteRoles({
              currentPage: pagination.page,
              per_page: pagination.per_page,
            });

      if (response) {
        console.log("📋 Full API Response:", response);
        console.log("📦 Items received:", response.items?.length || 0);

        const items = response.items || [];

        if (items.length === 0) {
          console.log("⚠️ No items received from API");
          setDelegatedAccess([]);
          setPagination({
            total: 0,
            page: 1,
            pages: 0,
            per_page: 10,
          });
          return;
        }

        // Update pagination if available
        if (response.total !== undefined) {
          setPagination({
            total: response.total,
            page: response.page || 1,
            pages: response.pages || 1,
            per_page: response.per_page || 10,
          });
        }

        const currentUserEmail = userProfile?.email?.toLowerCase();

        let filtered: any[] = [];

        if (currentRole === "ADMIN") {
          // ADMIN VIEW: Show users they invited (ADVISOR/PARTNER only)
          // Filter out self and show only guest roles
          filtered = items.filter((item: any) => {
            const isGuestRole =
              item.group === "ADVISOR" || item.group === "PARTNER";
            const guestEmail = item.user?.email?.toLowerCase();
            const isNotSelf = guestEmail !== currentUserEmail;

            console.log("🔍 [ADMIN] Checking item:", {
              id: item.id,
              group: item.group,
              guestEmail: item.user?.email,
              isGuestRole,
              isNotSelf,
              shouldShow: isGuestRole && isNotSelf,
            });

            return isGuestRole && isNotSelf;
          });
        } else {
          // GUEST VIEW: Show portals where they are invited
          // Show portals owned by others where this user is a guest
          filtered = items.filter((item: any) => {
            const tenantEmail = item.tenant?.user?.email?.toLowerCase();
            const isNotOwnPortal = tenantEmail !== currentUserEmail;
            const isGuestRole =
              item.group === "ADVISOR" || item.group === "PARTNER";

            console.log("🔍 [GUEST] Checking item:", {
              id: item.id,
              group: item.group,
              tenantEmail: item.tenant?.user?.email,
              currentUser: currentUserEmail,
              isNotOwnPortal,
              isGuestRole,
              shouldShow: isNotOwnPortal && isGuestRole,
            });

            return isNotOwnPortal && isGuestRole;
          });
        }

        console.log("📊 Total API items:", items.length);
        console.log("📊 Filtered items (shown):", filtered.length);
        console.log("✅ Final filtered list:", filtered);

        setDelegatedAccess(filtered);
      } else {
        console.log("❌ No response from API");
        setDelegatedAccess([]);
      }
    } catch (error: unknown) {
      console.error("❌ getRoles error:", error);
      if (error instanceof AxiosError) {
        console.error("API Error:", error?.response?.data?.message);
      }
      setDelegatedAccess([]);
    }
  };

  const visitPortal = async (data: switchAccountPayload) => {
    try {
      console.log("🚀 Calling switch_account API:", {
        group_id: data.group_id,
        endpoint: "POST /auth/switch_account",
      });

      const response = await switchAccount(data);

      console.log("📨 Switch account response:", response);

      if (response && response.token) {
        console.log("✅ Switch account successful, received new token");

        // Store new token
        const newToken = response.token;
        localStorage.setItem("authToken", newToken);

        // Find the selected access item to get the role
        const selectedAccess = delegatedAccess.find(
          (access) => access.id === data.group_id
        );

        if (selectedAccess) {
          const newRole = selectedAccess.group as "ADVISOR" | "PARTNER";
          setCurrentRole(newRole);

          // Store role in localStorage for persistence
          localStorage.setItem(
            "delegatedAccess",
            JSON.stringify({ currentRole: newRole })
          );

          console.log("✅ Role set to:", newRole);
          console.log("✅ Token stored, redirecting to dashboard");
        } else {
          console.warn("⚠️ Could not find selected access in list");
        }

        toast.dismiss();
        toast.success("Switching to portal...");

        // Clear current profile to force reload with new token
        clearProfile();

        // Navigate to dashboard
        navigate("/dashboard");

        // Reload to ensure all components use new token and role
        setTimeout(() => {
          console.log("🔄 Reloading page to apply new role...");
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
        console.error("API Error Details:", {
          status: error.response?.status,
          statusText: error.response?.statusText,
          data: error.response?.data,
          url: error.config?.url,
          method: error.config?.method,
          baseURL: error.config?.baseURL,
        });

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
      // Clear delegated access to reset role to ADMIN
      localStorage.removeItem("delegatedAccess");

      // Clear token to force re-login
      localStorage.removeItem("authToken");

      // Clear profile
      clearProfile();

      toast.success("Logged out from guest portal");

      // Redirect to login
      navigate("/login");

      // Reload to clear all state
      setTimeout(() => {
        window.location.reload();
      }, 100);
    } catch (error) {
      console.error("Error returning to own portal:", error);
      toast.error("Failed to return to own portal");
    }
  };

  useEffect(() => {
    console.log("🚀 useUserProfile mounted");
    if (!userProfile) {
      console.log("🔥 Fetching user profile...");
      fetchUser();
      getLinkedMembers();
    } else {
      console.log("✅ User profile already loaded:", userProfile.email);
    }
  }, []);

  useEffect(() => {
    if (userProfile) {
      const currentRole = getUserRole();
      console.log("🔄 User profile available, fetching delegated access");
      console.log("👤 User:", userProfile.email, "Role:", currentRole);
      getRoles();
    } else {
      console.log("⏳ Waiting for user profile...");
    }
  }, [userProfile, pagination.page, pagination.per_page]);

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

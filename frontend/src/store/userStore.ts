import { create } from "zustand";

export type UserRole = "ADMIN" | "ADVISOR" | "PARTNER";

interface UserProfile {
  id?: string;
  email?: string;
  first_name?: string;
  last_name?: string;
  phone_number?: string;
  tenant_id?: string;
  [key: string]: any;
}

interface UserState {
  userProfile: UserProfile | null;
  linkedMembers: any[];
  delegatedAccess: any[];
  currentRole: UserRole;
  setProfileData: (profile: UserProfile) => void;
  clearProfile: () => void;
  setDelegatedAccess: (access: any[]) => void;
  setLinkedMembers: (members: any[]) => void;
  deleteLinkedMember: (id: string) => void;
  setCurrentRole: (role: UserRole) => void;
}

export const useUserStore = create<UserState>((set) => ({
  userProfile: null,
  linkedMembers: [],
  delegatedAccess: [],
  currentRole: "ADMIN",

  setProfileData: (profile) => set({ userProfile: profile }),

  clearProfile: () =>
    set({
      userProfile: null,
      linkedMembers: [],
      delegatedAccess: [],
      currentRole: "ADMIN",
    }),

  setDelegatedAccess: (access) => set({ delegatedAccess: access }),

  setLinkedMembers: (members) => set({ linkedMembers: members }),

  deleteLinkedMember: (id) =>
    set((state) => ({
      linkedMembers: state.linkedMembers.filter((member) => member.id !== id),
    })),

  setCurrentRole: (role) => {
    set({ currentRole: role });
    localStorage.setItem(
      "delegatedAccess",
      JSON.stringify({ currentRole: role })
    );
  },
}));

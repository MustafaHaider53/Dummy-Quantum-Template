
import {create} from "zustand";
import {persist} from "zustand/middleware"
import {type groupedRoles } from "@/services/authService";
interface User{
    first_name: string;
    last_name: string;
    email: string;
    password:null;
    active: boolean;
    phone_number: string;
    tenant_id: string;
}
interface UserProfileType{
    userProfile: User | null;
    delegatedAccess:groupedRoles[];
    setProfileData:(user:User)=>void;
    setDelegatedAccess: (roles: groupedRoles[]) => void;
    clearProfile:()=>void
}
export const useUserStore = create<UserProfileType>()(
  persist(
    (set) => ({
      userProfile: null,
      delegatedAccess:[],
      setProfileData: (user) => set({ userProfile: user }),
      setDelegatedAccess: (roles) => set({ delegatedAccess: roles.filter((role) => role.group !== "ADMIN") }),
      clearProfile: () => {set({ userProfile: null , delegatedAccess: []})},
    }),
    {
      name: "user-profile", 
    }
  )
);
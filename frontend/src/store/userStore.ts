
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
    trial_used?:boolean;
    
}
interface UserProfileType{
    userProfile: User | null;
    linkedMembers:groupedRoles[];
    delegatedAccess:groupedRoles[];
    setProfileData:(user:User)=>void;
    setDelegatedAccess: (roles: groupedRoles[]) => void;
    clearProfile:()=>void
    setLinkedMembers:(members: groupedRoles[])=>void
    deleteLinkedMember:(id:string)=>void
}
export const useUserStore = create<UserProfileType>()(
  persist(
    (set) => ({
      userProfile: null,
      delegatedAccess:[],
      linkedMembers:[],
      setProfileData: (user) => set({ userProfile: user }),
      setDelegatedAccess: (roles) => set({ delegatedAccess: roles.filter((role) => role.group !== "ADMIN") }),
      clearProfile: () => {set({ userProfile: null , delegatedAccess: [],linkedMembers:[]})},
      setLinkedMembers:(members)=>{set({linkedMembers:members})},
      deleteLinkedMember: (id) => set((state) => ({
        linkedMembers: state.linkedMembers.filter(member => member.id !== id)
    })),
    }),
    {
      name: "user-profile", 
    }
  )
);
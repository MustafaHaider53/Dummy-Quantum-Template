
import {create} from "zustand";
import {persist} from "zustand/middleware"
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
    setProfileData:(user:User)=>void;
    clearProfile:()=>void
}
export const useUserStore = create<UserProfileType>()(
  persist(
    (set) => ({
      userProfile: null,
      setProfileData: (user) => set({ userProfile: user }),
      clearProfile: () => set({ userProfile: null }),
    }),
    {
      name: "user-profile", 
    }
  )
);
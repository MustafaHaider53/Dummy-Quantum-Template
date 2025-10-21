import { END_POINT } from "@/lib/apiURL";
import apiInvoker from "@/lib/apiInvoker";

interface getProfileResponse{
   message?:string;
   password:null;
    first_name: string;
    last_name: string;
    email: string;
    active: boolean;
    phone_number: string;
    tenant_id:string;
    role?:string
}   
export const getProfile =()=>{
    return apiInvoker<getProfileResponse>(END_POINT.user.profile,"GET")
}

export interface updateProfileRequest{
    
    first_name: string;
    last_name: string;
    email: string;
    active: boolean;
    phone_number: string;
}
 interface updateProfileResponse{
   message?:string
   password:null;
    first_name: string;
    last_name: string;
    email: string;
    active: boolean;
    phone_number: string;
    tenant_id:string;
}   
export const updateProfile =(payload:updateProfileRequest)=>{
    return apiInvoker<updateProfileResponse>(END_POINT.user.profile,"PUT",payload)
}


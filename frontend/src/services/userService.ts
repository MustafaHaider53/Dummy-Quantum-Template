import { END_POINT } from "@/lib/apiURL";
import apiInvoker from "@/lib/apiInvoker";

export const getProfile =()=>{
    return apiInvoker<{message:string}>(END_POINT.user.profile,"GET")
}

interface updateProfilePayload{
    password:null;
    first_name: string;
    last_name: string;
    email: string;
    active: boolean;
    phone_number: string;
}   
export const updateProfile =(payload:updateProfilePayload)=>{
    return apiInvoker<{message:string}>(END_POINT.user.profile,"PUT",payload)
}
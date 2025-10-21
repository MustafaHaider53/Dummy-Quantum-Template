import apiInvoker from "@/lib/apiInvoker"
import { END_POINT } from "@/lib/apiURL"
interface payload{
    email:string;
    password:string;
}
export const login = (payload:payload) => {
  return apiInvoker<{token:string}>(END_POINT.auth.login, "POST", payload)
}
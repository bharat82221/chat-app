import { useQuery } from "@tanstack/react-query"
import {authuser} from '../lib/api.js'

export const AuthUserInfo = ()=>{
    const {data,isLoading,error} = useQuery({
        queryKey:['logged in user'],
        queryFn: authuser,
        retry:false
    })
    
    return {AuthUser:data?.user,isLoading};
}
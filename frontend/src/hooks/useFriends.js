import { useQuery } from "@tanstack/react-query"
import { friendsfunc } from "../lib/api"

export const FriendsInfo = ()=>{
    const {data,isLoading} = useQuery({
        queryKey:['friends'],
        queryFn: friendsfunc
    })
    
    return {friends:data?.friends,isLoading}
}
import { useQuery } from "@tanstack/react-query"
import { getFriendRequests } from "../lib/api"

export const GetFriendReqInfo = ()=>{
    const {data,isLoading} = useQuery({
        queryKey:['friend requests'],
        queryFn:getFriendRequests
    })

    return {friendRequests:data,isLoading};
}
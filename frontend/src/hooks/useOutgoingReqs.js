import { useQuery } from "@tanstack/react-query"
import { outgoing } from "../lib/api"

export const outgoingReqsInfo = ()=>{
    const {data,isLoading} = useQuery({
        queryKey:['outgoing requests'],
        queryFn: outgoing
    })

    return {outgoingRequests:data?.outgoing_friend_requests,isLoading};
}

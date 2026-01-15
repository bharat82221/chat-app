import { useQuery } from "@tanstack/react-query"
import { recommends } from "../lib/api"

export const RecommendUsersInfo = ()=>{
    const {data,isLoading} = useQuery({
        queryKey:['recommend users'],
        queryFn: recommends
    })
    return {recommendUsers:data?.recommend_users,isLoading}
}
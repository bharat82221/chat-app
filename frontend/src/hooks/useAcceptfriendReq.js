import { useMutation, useQueryClient } from "@tanstack/react-query"
import { AcceptFriendReq } from "../lib/api"
import toast from "react-hot-toast";

export const AcceptFriendReqInfo = ()=>{
    const queryClient = useQueryClient();
    const {mutate,isPending} = useMutation({
        mutationFn:AcceptFriendReq,
        onSuccess:(res)=>{
            toast.success(res.msg,{
                position:'top-center'
            }),
            queryClient.invalidateQueries({queryKey:['friend requests']})
            queryClient.invalidateQueries({queryKey:['outgoing requests']})
            queryClient.invalidateQueries({queryKey:['friends']})
        },
        onError:(error)=>{toast.error(error?.response?.data?.msg || "Something went wrong", {
            position: 'top-center',
        })}
    })

    return {AcceptFriendReqMutation:mutate,isPending};
}
import { useMutation } from "@tanstack/react-query";
import { SendFriendReq } from "../lib/api";
import { useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

export const SendFriendReqInfo = ()=>{
    const queryClient = useQueryClient();
    const {mutate,isPending} = useMutation({
        mutationFn:SendFriendReq,
        onSuccess:(res)=>{
            toast.success(res.data.msg,{
                position:'top-center'
            });
            queryClient.invalidateQueries(['outgoing reqs'])
        },
        onError:(error)=>{toast.error(error?.response?.data?.msg || "Something went wrong", {
            position: 'top-center',
            });
        }
    }) 

    return {SendFriendReqMutation:mutate,isPending};
}
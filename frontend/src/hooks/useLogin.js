import { useMutation, useQueryClient } from "@tanstack/react-query";
import { login } from "../lib/api";
import toast from "react-hot-toast";

export const LoginInfo = ()=>{
    const queryclient = useQueryClient();

    const {mutate,isPending} = useMutation({
        mutationFn: login,
        onSuccess:(res)=>{
            toast.success(res.data.msg,{
                position:'top-center'
            });
            queryclient.invalidateQueries({queryKey:['logged in user']})
        },
        onError:(error)=>{toast.error(error?.response?.data?.msg || "Something went wrong", {
            position: 'top-center',
            });
        }
    })

    return {loginMutation:mutate,isPending};
}
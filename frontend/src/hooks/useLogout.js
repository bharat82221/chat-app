import { useMutation, useQueryClient } from "@tanstack/react-query"
import toast from "react-hot-toast";
import { logout } from "../lib/api";

export const Logoutinfo = ()=>{
    const queryclient = useQueryClient();
    const {mutate,isPending} = useMutation({
        mutationFn:logout,
        onSuccess:(res)=>{
            toast.success(res.data.msg,{
                position:'top-center'
            });
            queryclient.invalidateQueries({queryKey:['logged in user']});
        }
    })

    return {logoutmutation:mutate,isPending};
}
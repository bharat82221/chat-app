import { useQueryClient,useMutation } from "@tanstack/react-query";
import { signup } from "../lib/api";
import toast from "react-hot-toast";

export const SignupInfo = ()=>{
    const queryclient = useQueryClient();

    const {mutate,isPending} = useMutation({
        mutationFn: signup,
        onSuccess: (res)=>{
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

    return {signupMutation:mutate,isPending}
}
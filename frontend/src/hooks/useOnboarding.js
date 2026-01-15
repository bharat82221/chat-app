import { useMutation, useQueryClient } from "@tanstack/react-query"
import { onboarding } from "../lib/api";
import toast from "react-hot-toast";

export const OnboardingInfo = ()=>{
    const queryclient = useQueryClient();

    const {mutate,ispending} = useMutation({
        mutationFn:onboarding,
        onSuccess:(res)=>{
            toast.success(res.data.msg, {
                position:'top-center'
            })
            queryclient.invalidateQueries({queryKey:['logged in user']})
        },
        onError:(error)=>{toast.error(`${error?.response?.data?.msg} (${error?.response?.data?.fields.join(", ")})`, {
            position: 'top-center',
            });
        }
    })

    return {onboardingMutation:mutate,ispending} 
}
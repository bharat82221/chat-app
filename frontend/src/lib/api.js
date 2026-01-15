import axios from "axios";
import { axiosinstance } from "./axios";

export const signup = async(signupdata)=>{
    const res = await axiosinstance.post('/auth/signup',signupdata);
    return res;
}

export const login = async(logindata)=>{
    const res = await axiosinstance.post('/auth/login',logindata);
    return res;
}

export const logout = async()=>{
    const res = await axiosinstance.post('/auth/logout');
    return res;
}

export const onboarding = async(onboardingdata)=>{
    const res = await  axiosinstance.post('/auth/onboarding',onboardingdata);
    return res;
}

export const authuser = async()=>{
    try {
        const res = await axiosinstance.get('/auth/me');
        return res.data;   
    } catch (error) {
        return null;
    }
} 

export const recommends = async()=>{
    const res = await axiosinstance.get('/users');
    return res.data;
}

export const outgoing = async()=>{
    const res = await axiosinstance.get('/users/outgoing-friend-requests');
    return res.data;
}

export const SendFriendReq = async(id)=>{
    const res = await axiosinstance.post(`/users/friend-request/${id}`);
    return res;
}

export const getFriendRequests = async()=>{
    const res = await axiosinstance.get('/users/friend-requests');
    return res.data;
}

export const AcceptFriendReq = async(id)=>{
    const res = await axiosinstance.put(`/users/friend-request/${id}/accept`);
    return res.data;
}

export const friendsfunc  = async()=>{
    const res = await axiosinstance.get('/users/friends');
    return res.data;
}

export const GetstreamToken = async()=>{
    const res = await axiosinstance.get('/chats');
    return res.data;
}
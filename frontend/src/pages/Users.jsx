import { AuthUserInfo } from "../hooks/useAuthUser";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import { RecommendUsersInfo } from "../hooks/useRecommendUsers";
import Recommends from "../components/recommendsCard.jsx";
import { useState } from "react";
import { useEffect } from "react";
import  NoUsersFound from "../components/NoUsersFound.jsx";

const Users = ()=>{
    const {AuthUser,isLoading} = AuthUserInfo();

    const [recommends,setrecommends] = useState([]);
    const {recommendUsers} = RecommendUsersInfo();


    useEffect(()=>{
        if(recommendUsers) setrecommends(recommendUsers);
        
    },[recommendUsers])
    

    return(
        <section className="relative bg-[url('/signup_wallpaper.jpg')] bg-cover min-h-screen">
            <div className="h-full w-full bg-black opacity-50 absolute top-0 left-0">
            </div>
            <Navbar />
            <Sidebar />

            <div className="absolute top-[8%] left-[5%] right-0 bottom-0 overflow-y-auto p-4 text-white ">
                <div className="bg-gradient-to-r from-purple-900 to-blue-900 p-6 rounded-xl shadow-lg text-center mb-8">
                    <h1 className="text-3xl font-bold text-white">Meet New Friends</h1>
                    <p className="text-white mt-2">Say hello, send a request, and start chatting right away!</p>
                </div>
                <div className="grid grid-cols-3 gap-4">
                    {recommends.length > 0 ? recommends.map((users)=>{
                        return <Recommends key={users._id} users={users}/>
                    }): <NoUsersFound />}
                </div>
            </div>
        </section>
    )
}

export default Users;
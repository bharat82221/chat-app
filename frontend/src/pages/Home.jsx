import { AuthUserInfo } from "../hooks/useAuthUser";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import { PiChatsCircle } from "react-icons/pi";
import { FriendsInfo } from "../hooks/useFriends";
import { useState } from "react";
import { useEffect } from "react";
import { Link } from "react-router-dom";

const Home = ()=>{
    const {AuthUser,isLoading} = AuthUserInfo();
    const [friendsList,setfriendsList] = useState([]);
    const {friends} = FriendsInfo();

    useEffect(()=>{
        setfriendsList(friends);
    },[friends])

    console.log(friendsList);

    return(
        <section className="relative bg-[url('/signup_wallpaper.jpg')] bg-cover min-h-screen">
            <div className="h-full w-full bg-black opacity-50 absolute top-0 left-0">
            </div>
            <Navbar />
            <Sidebar />
            

            <div className="absolute top-[8%] left-[4.5%] right-0 bottom-0 overflow-y-auto text-white">
                {friendsList?.friends?.length > 0 ?<div className=" bg-[#121b2a] shadow-lg text-center w-1/4 h-full p-2 ">
                  <div className="flex items-center justify-between pr-4 mb-6">
                    <PiChatsCircle className="w-14 h-14 p-2"/>
                    <h1 className="text-2xl font-semibold">Chats</h1>
                  </div>

                  {friendsList.friends.map((friend, index) => (
                    <Link to={`/chats/${friend._id}`}
                    key={index}
                    className="flex items-center gap-3 bg-[#1e293b] hover:bg-[#334155] transition-all duration-300 rounded-2xl p-3 cursor-pointer shadow-sm hover:shadow-md mb-4"

                    >
                        <img
                            src={friend.profilepic}
                            alt={friend.name}
                            className="w-12 h-12 rounded-full border-2 border-[#38bdf8]"
                        />
                        <div className="flex flex-col justify-start items-start">
                            <h3 className="font-semibold text-white text-[16px]">{friend.name}</h3>
                            <p className="text-gray-400 text-sm">
                            {friend.lastMessage || "Say hi 👋"}
                            </p>
                        </div>
                        <div className="ml-auto text-xs text-gray-400">
                            {friend.lastSeen || "Online"}
                        </div>
                    </Link>
                ))}
                </div>:
                <div className="h-full w-full flex flex-col items-center justify-center text-4xl">
                    😎 Hey there!
                    <span className="text-2xl mt-3 ml-5"> Start chatting by adding a friend.</span>
                </div>}
            </div>
        </section>
    )
}

export default Home;
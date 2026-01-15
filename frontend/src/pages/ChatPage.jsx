import React, { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query';
import { GetstreamToken } from '../lib/api';
import Loading from '../components/Loading';
import { useState } from 'react';
import { StreamChat } from 'stream-chat';
import { AuthUserInfo } from "../hooks/useAuthUser";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import { PiChatsCircle } from "react-icons/pi";
import { FriendsInfo } from "../hooks/useFriends";
import { Link } from "react-router-dom";
import {
  Channel,
  ChannelHeader,
  Chat,
  MessageInput,
  MessageList,
  Thread,
  Window,
} from "stream-chat-react";
import toast from 'react-hot-toast';

const ChatPage = () => {
   const {AuthUser,isLoading} = AuthUserInfo();
   const [friendsList,setfriendsList] = useState([]);
   const {friends} = FriendsInfo();

   useEffect(()=>{
     setfriendsList(friends);
   },[friends])

    console.log(friendsList);  
  const {id :friendid} = useParams();

  const [chatClient, setChatClient] = useState(null);
  const [channel, setChannel] = useState(null);
  const [loading, setLoading] = useState(true);

  const {data} = useQuery({
    queryKey:['stream token'],
    queryFn: GetstreamToken,
    enabled: !!AuthUser
  })

  useEffect(()=>{
    const setupChat = async()=>{
        if(!data?.getstream_token || !AuthUser) return;

        try {
            console.log("Initializing stream chat client...");

            const client = StreamChat.getInstance(import.meta.env.VITE_STREAM_API_KEY);

            await client.connectUser({
                id: AuthUser._id,
                name: AuthUser.name,
                image: AuthUser.profilepic,
            },data.getstream_token);

            const channelId = [AuthUser._id, friendid].sort().join("-");

            const channel = client.channel('messaging', channelId, {
                members: [AuthUser._id, friendid]
            });

            await channel.create();

            setChatClient(client);
            setChannel(channel);
        } catch (error) {
            toast.error("Error setting up chat:", error);
        }finally{
            setLoading(false);
        }
    }
    setupChat();
  },[AuthUser,data,friendid])

  if (loading || !chatClient || !channel) return <Loading />;

  return (
    <section className="relative bg-[url('/signup_wallpaper.jpg')] bg-cover min-h-screen">
            <div className="h-full w-full bg-black opacity-50 absolute top-0 left-0">
            </div>
            <Navbar />
            <Sidebar />
            

            <div className="absolute top-[8%] left-[4.5%] right-0 bottom-0 text-white flex">
                {friendsList?.friends?.length > 0 ?<><div className=" bg-[#121b2a] shadow-lg text-center w-1/4 h-full p-2 ">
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
                </div>
                <div className='overflow-y-auto w-3/4 h-full p-2'>
                    <Chat client={chatClient}>
                        <Channel channel={channel}>
                        <div className="w-full relative">
                            <Window className="">
                            <ChannelHeader />
                            <MessageList className="bg-transparent"/>
                            <MessageInput focus />
                            </Window>
                        </div>
                        <Thread />
                        </Channel>
                    </Chat>
                </div>
                </>:
                <div className="h-full w-full flex flex-col items-center justify-center text-4xl">
                    😎 Hey there!
                    <span className="text-2xl mt-3 ml-5"> Start chatting by adding a friend.</span>
                </div>}
            </div>
        </section>
  )
}

export default ChatPage

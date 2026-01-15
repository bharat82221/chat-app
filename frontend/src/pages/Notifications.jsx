import { AuthUserInfo } from "../hooks/useAuthUser";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import {GetFriendReqInfo} from '../hooks/useGetFriendReqs';
import { FaUserCheck } from "react-icons/fa";
import { IoIosNotifications } from "react-icons/io";
import { CiChat1 } from "react-icons/ci";
import { AcceptFriendReqInfo } from "../hooks/useAcceptfriendReq";
import NoNotificationsFound from "../components/NoNotificationsFound";

const Notifications = ()=>{
    const {AuthUser,isLoading} = AuthUserInfo();
    const {friendRequests} = GetFriendReqInfo();
    const {AcceptFriendReqMutation} = AcceptFriendReqInfo();

    const incomingRequests = friendRequests?.myfriendrequests_pending || [];
    const AcceptedRequests = friendRequests?.myfriendrequests_accepted || [];
    console.log(incomingRequests);

    return(
        <section className="relative bg-[url('/signup_wallpaper.jpg')] bg-cover min-h-screen">
            <div className="h-full w-full bg-black opacity-50 absolute top-0 left-0">
            </div>
            <Navbar />
            <Sidebar />

            <div className="absolute top-[8%] left-[5%] right-0 bottom-0 overflow-y-auto p-4 text-white bg-gradient-to-r from-purple-900 to-blue-900 rounded-xl shadow-lg flex justify-center m-2 my-3">
                <div className="w-3/5">
                    {incomingRequests.length === 0 && AcceptedRequests.length === 0 ? <NoNotificationsFound />:
                    <>
                        <h1 className="text-4xl font-bold text-white mb-8 mt-4 ml-2 ">Notifications</h1>
                        <div className="flex gap-1 items-center">
                            <FaUserCheck className="w-11 h-11 p-2" />
                            <span className="mr-1">Friend Requests</span>
                            <span className="px-2 bg-blue-950 text-white rounded-full">{incomingRequests.length}</span>
                        </div>
                        <div className="w-full bg-blue-950 ml-1 rounded-xl p-2 mb-5">
                            {incomingRequests.length > 0 ? incomingRequests.map((req)=>{
                                return(
                                    <div className="flex justify-between items-center border-white border-2 p-3 mb-2 rounded-xl" key={req._id}>
                                        <div className="flex gap-4 items-center">
                                            <img src={req.Sender.profilepic} alt="" className="w-11 h-11 border-2 border-[#38bdf8] rounded-full"/>
                                            <div className="flex flex-col">
                                                <span className="font-semibold">{req.Sender.name}</span>
                                                <span>{req.Sender.location}</span>
                                            </div>
                                        </div>
                                        <button className="p-1 px-3 text-white bg-blue-900 hover:bg-blue-800 rounded-full text-center" onClick={()=>{AcceptFriendReqMutation(req._id)}}>
                                            Accept
                                        </button>
                                    </div>
                                )
                            }):<div className="flex justify-center items-center h-16">
                                <p className="text-2xl text-center p-4">No new requests</p>
                            </div>}
                        </div>
                        <div className="flex gap-1 items-center">
                            <IoIosNotifications className="w-11 h-11 p-2" />
                            <span>New Friends</span>
                        </div>
                        <div className="w-full bg-blue-950 ml-1 rounded-xl p-2 mb-8">
                            {AcceptedRequests.length > 0 ? AcceptedRequests.map((req)=>{
                                return(
                                    <div className="flex justify-between items-center border-white border-2 p-3 mb-2 rounded-xl" key={req._id}>
                                        <div className="flex gap-4 items-center">
                                            <img src={req.Receiver.profilepic} alt="" className="w-11 h-11 border-2 border-[#38bdf8] rounded-full"/>
                                            <div className="flex flex-col">
                                                <span className="font-semibold">{req.Receiver.name}</span>
                                                <span>{req.Receiver.name} has accepted your friend request</span>
                                            </div>
                                        </div>
                                        <button className="px-2 pr-3 text-white bg-blue-900 hover:bg-blue-800 rounded-full text-center flex items-center justify-center">
                                            <CiChat1 className="w-9 h-9 p-2"/>View
                                        </button>
                                    </div>
                                )
                            }):<div className="flex justify-center items-center h-16">
                                <p className="text-2xl text-center p-4">No new Friends</p>
                            </div>}
                        </div>
                    </>}
                </div>
            </div>
        </section>
    )
}

export default Notifications;
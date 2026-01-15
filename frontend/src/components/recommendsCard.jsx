import React, { useEffect } from 'react'
import { countryFlags } from '../lib/flags'
import { CiLocationOn } from "react-icons/ci";
import { FiUserPlus } from "react-icons/fi";
import { useState } from 'react';
import { outgoingReqsInfo } from '../hooks/useOutgoingReqs';
import { FaUserCheck } from "react-icons/fa";
import {SendFriendReqInfo} from "../hooks/useSendFriendReqs";

const recommendsCard = (props) => {
  const [OutgoReq,setOutgoReq] = useState(new Set());
  const {outgoingRequests} = outgoingReqsInfo();

  const {SendFriendReqMutation} = SendFriendReqInfo();

  useEffect(()=>{
    const ids = new Set();
    if(outgoingRequests && outgoingRequests.length>0){
        outgoingRequests.forEach((req) => {
            ids.add(req.Receiver._id);
        });
        setOutgoReq(ids);
    }
    console.log(OutgoReq);
  },[outgoingRequests])

  return (
    <div className='bg-blue-950 flex flex-col h-60 p-2 rounded-2xl justify-between transition-all duration-300'>
        <div className='flex justify-between px-3 items-center'>
            <div className='flex gap-2 items-center'>
                <img src={props.users.profilepic} alt="profile pic not found" className='rounded-full w-12 h-12 border-2 border-[#38bdf8]'/>
                <div className='flex flex-col items-start justify-center'>
                    <h1 className='text-white text-2xl px-2'>{props.users.name}</h1>
                    <h1 className='text-white'><CiLocationOn className='inline-block' />{props.users.location}</h1>
                </div>
            </div>
            <img src={countryFlags[props.users.nationality]} alt="" className='rounded-full w-12 h-12'/>
        </div>
        <div className='px-3'>
            <h1 className='text-white text-xl'>{props.users.bio}</h1>
        </div>
        {OutgoReq.has(props.users._id) ?
        <button className='bg-blue-800 flex justify-center items-center gap-2 rounded-full w-full p-2 hover:bg-blue-900 hover:scale-95 transition-all duration-300'>
          <FaUserCheck className='w-8 h-8 text-white'/>
          <h1 className='text-white'>Request Sent</h1>
        </button>:
        <button className='bg-blue-800 flex justify-center items-center gap-2 rounded-full w-full p-2 hover:bg-blue-900 hover:scale-95 transition-all duration-300' onClick={()=>{
            console.log("clicked");
            SendFriendReqMutation(props.users._id);
        }}>
            <FiUserPlus className='w-8 h-8 text-white'/>
            <h1 className='text-white'>Send Friend Request</h1>
        </button>
        }

    </div>
  )
}

export default recommendsCard

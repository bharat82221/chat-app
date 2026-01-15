import React from 'react'
import { FaHome } from "react-icons/fa";
import { IoSunnyOutline } from "react-icons/io5";
import { AuthUserInfo } from '../hooks/useAuthUser';
import { MdLogout } from "react-icons/md";
import { Logoutinfo } from '../hooks/useLogout';
import { useNavigate } from "react-router-dom";
import { useEffect } from 'react';

const Navbar = () => {
  const { AuthUser, isLoading } = AuthUserInfo();
  const navigate = useNavigate();
  const {logoutmutation} = Logoutinfo(); 

  return (
    <nav className='bg-[#0a0f1a] w-full h-[8%] fixed top-0 left-0 z-10'>
      <div className='flex items-start justify-between'>
        <img src="/chatty_logo_1.png" alt="" className='w-9 mt-3 ml-3'/>
        <div className='flex mr-8 gap-4 text-white'>
          <IoSunnyOutline className='w-11 h-11 mt-2 ml-2 hover:bg-blue-900 hover:rounded-full hover:cursor-pointer p-2'/>
          <div className='flex gap-2 items-center justify-center hover:cursor-pointer '>
            <img 
              src={AuthUser.profilepic} 
              className='w-11 h-11 mt-2 ml-2 hover:bg-blue-900 hover:cursor-pointer rounded-full p-2'
            />
            <div className='mt-3'>
              <h1>{AuthUser.name}</h1>
              <h2 className='text-green-500 text-[0.85rem]'>Online <span className='text-green-500'>●</span></h2>
            </div>
          </div>
          <MdLogout
            className="w-11 h-11 p-2 mt-2 ml-2 hover:bg-blue-900 hover:rounded-full cursor-pointer"
            onClick={() =>{
              logoutmutation();
            }}
          />
        </div>
      </div>
    </nav>
  )
}

export default Navbar

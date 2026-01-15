import React from 'react'
import { Link } from "react-router-dom";
import { FaHome } from "react-icons/fa";
import { FaUserFriends } from "react-icons/fa";
import { IoIosNotifications } from "react-icons/io";

const Sidebar = () => {
  return (
    <aside className='h-screen w-[4.6%] bg-[#0a0f1a] text-white fixed top-[8%] left-0'>
      <div className='mt-14 justify-center'>
        <Link to='/' className='w-4/5 '> <FaHome className='w-11 h-11 my-8 ml-2 hover:bg-blue-900 hover:rounded-full p-2'/> </Link>
        <Link to='/users' className='w-4/5'> <FaUserFriends className='w-11 h-11 my-8 ml-2 hover:bg-blue-900 hover:rounded-full p-2'/> </Link>
        <Link to='/notifications' className='w-4/5'> <IoIosNotifications className='w-11 h-11 my-8 ml-2 hover:bg-blue-900 hover:rounded-full p-2'/> </Link>
      </div>
    </aside>
  )
}

export default Sidebar

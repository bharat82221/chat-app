import React from 'react'
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CiLocationOn, CiShuffle } from "react-icons/ci";
import { OnboardingInfo } from '../hooks/useOnboarding';
import { CiGlobe } from "react-icons/ci";
import { countryFlags } from '../lib/flags';
import { GiShipWheel } from "react-icons/gi";
import { IoMdArrowDropdown } from "react-icons/io";
import { AuthUserInfo } from '../hooks/useAuthUser';
import { useEffect } from 'react';



const Onboarding = () => {
  const {AuthUser,isLoading} = AuthUserInfo();

  const [onboardingdata,setonboardingdata] = useState({
      name:"",
      bio:"",
      location:"",
      language:"",
      profilepic:"",
      nationality:""
  })

  useEffect(() => {
    if (AuthUser) {
      setonboardingdata({
        name: AuthUser.name || "",
        bio: AuthUser.bio || "",
        location: AuthUser.location || "",
        language: AuthUser.language || "",
        profilepic: AuthUser.profilepic || "",
        nationality: AuthUser.nationality || ""
      });
    }
  }, [AuthUser]);


  const {onboardingMutation,ispending} = OnboardingInfo();

  const handleonboarding = (e)=>{
      e.preventDefault();
      onboardingMutation(onboardingdata);
  }

  return (
    <>
      <section className="w-full h-screen bg-[url('/signup_wallpaper.jpg')] bg-cover bg-relative flex justify-center items-center p-1">
          <div className="w-2/6 h-screen bg-black opacity-40 absolute left-0 top-0" style={{ clipPath: "polygon(0 0, 100% 0, 0% 100%, 0% 100%)" }}>
          </div>

          <div id='bgSideShadow' className="w-2/6 h-screen bg-black opacity-40 absolute right-0 top-0" style={{ clipPath: "polygon(100% 0, 100% 0, 100% 100%, 0% 100%)" }}>
          </div>

          <div className="w-3/6 h-full bg-transparent z-10 border-4 border-white flex rounded-2xl p-2">
              <div className="w-full h-full bg-black bg-opacity-30 text-white rounded-2xl p-4">
                <div className='flex flex-col justify-center items-center gap-8'>
                  <div className='flex justify-between w-full'>
                     <div className='flex gap-2 justify-center items-center p-2 bg-blue-900 hover:bg-blue-950  hover:cursor-pointer rounded-xl'>
                         <CiGlobe />
                         <select name="language" id="language" value={onboardingdata.language} className='bg-transparent focus:outline-none cursor-pointer' onChange={(e)=>{setonboardingdata({...onboardingdata,language:e.target.value})}}>
                            <option value="English" className='text-white bg-blue-900'>English</option>
                            <option value="Hindi" className='text-white bg-blue-900'>Hindi</option> 
                         </select>
                     </div>
                     <h1 className='text-[2rem] font-semibold '>Complete Your Profile</h1>
                     <div className='flex gap-2 justify-center items-center p-2 bg-gray-800 hover:bg-gray-900 hover:cursor-pointer rounded-xl '>
                        {onboardingdata.nationality && (
                          <img
                            src={countryFlags[onboardingdata.nationality]}
                            alt={onboardingdata.nationality}
                            className='w-5'
                          />
                        )}
                        <select name="nation" id="nation" value={onboardingdata.nationality} className='bg-transparent focus:outline-none cursor-pointer' onChange={(e)=>{setonboardingdata({...onboardingdata,nationality:e.target.value})}}>
                          {Object.keys(countryFlags).map((i)=>{
                            return(<> <option value={i} key={i} className='text-white bg-blue-900'>
                                {i}
                              </option>
                            </>
                            )
                          })}
                        </select>
                     </div>
                  </div>
                  {onboardingdata.profilepic!="" ? (
                    <img
                      key={onboardingdata.profilepic}
                      className='rounded-full w-24 h-24'
                      src={onboardingdata.profilepic}
                      alt='profile image'
                    />
                  ):<div className='rounded-full w-24 h-24 bg-gray-600'></div>}
                  <div className='p-3 rounded-xl bg-blue-900 text-white hover:cursor-pointer flex items-center justify-center gap-2 hover:bg-blue-950' onClick={()=>{setonboardingdata({...onboardingdata,profilepic:`https://avatar.iran.liara.run/public/${Math.floor(Math.random()*100)+1}`})}}><CiShuffle /> Generate Random Avatar</div>
                </div>
                <form id='LoginForm' onSubmit={handleonboarding} className="text-white mt-4 flex flex-col flex-1">
                    <div className='flex flex-col gap-2'>
                        <label htmlFor="email">Full Name</label>
                        <input
                          type="text" 
                          name="name" 
                          value={onboardingdata.name}
                          placeholder="Name..."
                          autoComplete="off"
                          className="w-full p-2 border-2 bg-gray-200 border-black rounded-xl text-black mb-7 focus:outline-none"
                          onChange={(e)=>{ setonboardingdata({...onboardingdata,name:e.target.value})}}
                          id="Email"
                        />
                    </div>
                    <div>
                        <label htmlFor='bio'>Bio</label>
                        <textarea
                          name="bio" 
                          value={onboardingdata.bio}
                          placeholder="Enter about yourself..."
                          autoComplete="off"
                          className="w-full h-24 p-2 border-2  bg-gray-200 border-black rounded-xl text-black mb-4 focus:outline-none"
                          onChange={(e)=>{ setonboardingdata({...onboardingdata,bio:e.target.value})}}
                          id="bio"
                        />
                    </div>
                    <div>
                        <label htmlFor='location'>Location</label>
                        <input
                          type="text" 
                          name="location" 
                          value={onboardingdata.location}
                          placeholder="🧭 Location..."
                          autoComplete="off"
                          className="w-full p-2 border-2  bg-gray-200 border-black rounded-xl text-black mb-2 focus:outline-none"
                          onChange={(e)=>{ setonboardingdata({...onboardingdata,location:e.target.value})}}
                          id="location"
                        />
                    </div>
                    <button type="submit" className="w-full flex justify-center items-center gap-2 py-4 text-white rounded-xl bg-blue-900 my-4 text-center hover:bg-blue-950">
                        <GiShipWheel />
                        Complete Onboarding...
                    </button>
                </form>
              </div>
          </div>
      </section>
    </>
  )
}

export default Onboarding

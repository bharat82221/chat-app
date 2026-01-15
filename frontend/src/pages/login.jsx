import { useState } from "react";
import { Link } from "react-router-dom";
import { FaLock } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { login } from "../lib/api";
import toast, { Toaster } from "react-hot-toast";
import { useGSAP } from "@gsap/react";
import { LoginInfo } from "../hooks/useLogin";
import gsap from 'gsap'

const Login = ()=>{
    const [logindata,setlogindata] = useState({
        email:"",
        password:""
    })

   const {loginMutation,ispending} = LoginInfo();

    const handlelogin = (e)=>{
        e.preventDefault();
        loginMutation(logindata);
    }

    return(
        <section className="w-full h-screen bg-[url('/signup_wallpaper.jpg')] bg-cover bg-relative flex justify-center items-center">
            <div id='bgSideShadow' className="w-2/5 h-screen bg-black opacity-40 absolute right-0 top-0" style={{ clipPath: "polygon(20% 0, 100% 0, 100% 100%, 0% 100%)" }}>
            </div>

            <div className="w-3/5 h-4/5 bg-transparent z-10 border-4 border-white flex rounded-2xl">
                <div id='sideBlock' className="w-[45%] h-full" style={{ clipPath: "polygon(0 0, 100% 0, 80% 100%, 0% 100%)" }}>
                </div>

                <div className="w-[55%] text-center h-full bg-white text-black" style={{ clipPath: "polygon(20% 0, 100% 0, 100% 100%, 0% 100%)" }}>
                    <div className="flex items-center justify-between my-3 mt-6">
                        <img src="/chatty_logo_1.png" alt="chatty_logo" className="w-14 animate-bounce ml-28"/>
                        <img src="/chatty_name.png" alt="chatty_name" className="w-32 mr-8"/>
                    </div>
                    <form id='LoginForm' onSubmit={handlelogin} className="text-black m-6 mt-16 ml-14">
                        <div className="bg-gradient-to-r bg-clip-text text-transparent from-blue-950 to-blue-700">
                            <h1 className="text-4xl font-bold mb-5">Welcome Back !</h1>
                        </div>
                        <div>
                            <input
                             type="email" 
                             name="Email" 
                             value={logindata.email}
                             placeholder="Email"
                             autoComplete="off"
                             className="w-4/5 p-2 border-2 border-black my-4"
                             onChange={(e)=>{ setlogindata({...logindata,email:e.target.value})}}
                             id="Email"
                            />
                        </div>
                        <div>
                            <input
                             type="text" 
                             name="password" 
                             value={logindata.password}
                             placeholder="Password"
                             autoComplete="off"
                             className="w-4/5 p-2 border-2 border-black mt-4 mb-12"
                             onChange={(e)=>{ setlogindata({...logindata,password:e.target.value})}}
                             id="password"
                            />
                        </div>
                        <button type="submit" className="w-4/5 p-2 py-3 text-white bg-gradient-to-r from-blue-950 via-blue-900 to-blue-700 rounded-xl hover:scale-105 transition-all duration-300 my-4 text-center">
                            Sign In
                        </button>
                        <div className="ml-8 text-center">
                            Let's create account?&nbsp;
                            <Link to='/signup' className="text-blue-600 hover:underline hover:text-blue-800">Sign Up</Link>
                        </div>
                    </form>
                </div>
            </div>
        </section>
    )
}

export default Login;
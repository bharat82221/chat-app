import { useState } from "react";
import { Link, Links } from "react-router-dom";
import { IoPersonOutline } from "react-icons/io5";
import { FaLock } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { SignupInfo } from "../hooks/useSignup";
import toast, { Toaster } from "react-hot-toast";

const SignUp = ()=>{
    const [signupdata,setsignupdata] = useState({
        name:"",
        email:"",
        password:""
    })

    const {signupMutation,ispending} = SignupInfo();

    const handlesignup = (e)=>{
        e.preventDefault();   
        signupMutation(signupdata);
    }

    return(
        <section className="w-full h-screen bg-[url('/signup_wallpaper.jpg')] bg-cover bg-relative flex justify-center items-center">
            <div className="w-2/5 h-screen bg-black opacity-40 absolute left-0 top-0" style={{ clipPath: "polygon(0 0, 100% 0, 80% 100%, 0% 100%)" }}>
            </div>

            <div className="w-3/5 h-4/5 bg-transparent z-10 border-4 border-white flex rounded-2xl">
                <div className="w-[55%] h-full bg-white p-8" style={{ clipPath: "polygon(0 0, 100% 0, 80% 100%, 0% 100%)" }}>
                    <div className="flex items-center justify-between mb-3">
                        <img src="/chatty_logo_1.png" alt="chatty_logo" className="w-14 animate-bounce"/>
                        <img src="/chatty_name.png" alt="chatty_name" className="w-32"/>
                    </div>
                    <form onSubmit={handlesignup} className="text-black m-6">
                        <div className="bg-gradient-to-r bg-clip-text text-transparent from-blue-800 to-blue-600">
                            <h1 className="text-4xl font-bold mb-5">Create Your Account</h1>
                        </div>
                        <div>
                            <input
                             type="text" 
                             name="name" 
                             value={signupdata.name}
                             placeholder="Username"
                             autoComplete="off"
                             className="w-4/5 p-2 border-2 border-black my-4"
                             onChange={(e)=>{ setsignupdata({...signupdata,name:e.target.value})}}
                             id="name"
                            />
                        </div>
                        <div>
                            <input
                             type="email" 
                             name="Email" 
                             value={signupdata.email}
                             placeholder="Email"
                             autoComplete="off"
                             className="w-4/5 p-2 border-2 border-black my-4"
                             onChange={(e)=>{ setsignupdata({...signupdata,email:e.target.value})}}
                             id="Email"
                            />
                        </div>
                        <div>
                            <input
                             type="text" 
                             name="password" 
                             value={signupdata.password}
                             placeholder="Password"
                             autoComplete="off"
                             className="w-4/5 p-2 border-2 border-black mt-4 mb-12"
                             onChange={(e)=>{ setsignupdata({...signupdata,password:e.target.value})}}
                             id="password"
                            />
                        </div>
                        <button type="submit" className="w-4/5 p-2 py-3 text-white bg-gradient-to-r from-blue-950 via-blue-900 to-blue-700 rounded-xl hover:scale-105 transition-all duration-300 my-4 text-center">
                            Sign up
                        </button>
                        <div className="ml-8">
                            Already have an account?&nbsp;
                            <Link to='/login' className="text-blue-600 hover:underline hover:text-blue-800">Sign in </Link>
                        </div>
                    </form>
                </div>
            </div>
        </section>
    )
}

export default SignUp;
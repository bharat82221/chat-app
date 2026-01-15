import { FiLoader } from "react-icons/fi";

const Loadingbar = ()=>{
    return(
        <div className="h-screen flex items-center justify-center bg-[url('/signup_wallpaper.jpg')] bg-cover relative">
            <div className="h-full w-full bg-white opacity-30 absolute left-0 top-0">

            </div>
            <FiLoader className="animate-spin w-16 h-16">
            </FiLoader>
        </div>
    )
}

export default Loadingbar
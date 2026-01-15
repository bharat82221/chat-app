import user_model from "../models/user.js";
import jwt from 'jsonwebtoken'
import { UpsertStreamUsers } from "../lib/stream.js";

const signup = async (req,res)=>{
    const {name,email,password} = req.body;


    try {
        if(!name || !email || !password){
            return res.status(401).json({msg:"All fields are required"})
        }

        if(password.length<8){
            return res.status(400).json({msg:"Password must be at least 8 characters long"})
        }

        const email_format = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/
        if(!email_format.test(email)){
            return res.status(400).json({msg:"Invalid email format"});
        }

        const existing_user = await user_model.findOne({email})
        if(existing_user){
            return res.status(400).json({msg:"User already exists with same emailID"});
        }

        const profilepic = `https://avatar.iran.liara.run/public`;
        const user = await user_model.create({
            name,email,password,profilepic:profilepic
        });

        try {
            await UpsertStreamUsers({
                id: user._id.toString(),
                name,
                email,
                profilepic
            })
            console.log('user created on stream');
        } catch (error) {
            console.log(error);
        }

        const token = jwt.sign({userID:user._id},process.env.JWT_SECRET_KEY,{expiresIn:'5d'});

        res.cookie('token',token,{
            maxAge:5*24*60*60*1000,
            secure:process.env.NODE_ENV==='production',
            sameSite:'Strict',
            httpOnly:true
        })


        return res.status(201).json({success:true,msg:"user created successfully",user:user})

    } catch (error) {
        console.log(error);
        res.status(500).json({success:false,msg:"internal server error"})
    }
}

const login = async (req,res)=>{
    const {email,password} = req.body;
    try {
        if(!email || !password){
            return res.status(401).json({msg:"All fields are required"});
        }

        const email_format = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/
        if(!email_format.test(email)){
            return res.status(400).json({msg:"Invalid email format"});
        }

        const find_user = await user_model.findOne({email});
        if(!find_user){
            return res.status(404).json({msg:"User email not found"});
        }

        const ispasswordcorrect = await find_user.match_password(password);
        if(!ispasswordcorrect){
            return res.status(401).json({msg:"Password not correct"});
        }

        const token =  jwt.sign({userID:find_user._id},process.env.JWT_SECRET_KEY,{expiresIn:'5d'});
        res.cookie('token',token,{
            maxAge:5*24*60*60*1000,
            secure:process.env.NODE_ENV==='production',
            sameSite:'Strict',
            httpOnly:true
        })

        res.status(200).json({success:true,msg:'User Login successfully'})
    } catch (error) {
        console.log(error);
        res.status(500).json({success:false,msg:"internal server error"})
    }
}

const logout = (req,res)=>{
    res.clearCookie('token');
    res.status(200).json({success:true,msg:'User logout successfully'});
}

const onboard = async (req,res)=>{
    const user = req.user;
    const {name,location,bio,language,profilepic,nationality} = req.body;
    try {

        if(!name || !location || !bio || !language || !nationality){
            return res.status(400).json({msg:"These fields are required",fields:[
                !name && "name",
                !location && "location",
                !nationality && "nationality",
                !bio && "bio",
                !language && "language"
            ].filter(Boolean)})
        }

        const updated_user = await user_model.findByIdAndUpdate(user.id,{
            ...req.body,
            isonboarded:true
        },{new:true});

        if (!updated_user) return res.status(404).json({ message: "User not found" });

        await UpsertStreamUsers({
            id: updated_user._id.toString(),
            name: updated_user.name,
            email: updated_user.email,
            profilepic: updated_user.profilepic
        })

        res.status(200).json({success:true,msg:"User onboarded successfully",user:updated_user})

    } catch (error) {
        console.log("error in onboard",error);
        res.status(500).json({msg:"Internal server error"});
    }
}

export {signup,login,logout,onboard}





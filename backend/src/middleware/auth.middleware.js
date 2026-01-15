import jwt from 'jsonwebtoken';
import user_model from '../models/user.js';

const Route_protection = async (req,res,next)=>{
    try {
        const token = req.cookies.token;
        if(!token) return res.status(400).json({msg:"Token Not authorized"});

        const decoded = jwt.verify(token,process.env.JWT_SECRET_KEY);
        if(!decoded)return res.status(400).json({msg:"Invalid token"});

        const user = await user_model.findById(decoded.userID).select('-password');
        if(!user) return res.status(404).json({msg:"User not found"});

        req.user = user;
        next();

    } catch (error) {
        console.log(error);
        res.status(500).json({msg:"Internal server error"});
    }
}

export default Route_protection;
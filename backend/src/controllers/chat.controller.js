import { generateStreamToken } from "../lib/stream.js";

export const GetstreamToken = async (req, res) => {
    try {
        const getstream_token = generateStreamToken(req.user.id);
        res.status(200).json({success:true,getstream_token});
    } catch (error) {
        console.log("error while generating stream token",error)
        res.status(500).json({success:false,message:error.message});
    }
}
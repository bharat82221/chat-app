import mongoose from "mongoose";

const friend_requests_schema = new mongoose.Schema({
    Sender:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    Receiver:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    Status:{
        type:String,
        default:"pending",
    }
},{timestamps:true})

export const friend_requests_model = mongoose.model("FriendReqs",friend_requests_schema);

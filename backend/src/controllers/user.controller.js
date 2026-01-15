import user_model from "../models/user.js";
import { friend_requests_model } from "../models/friendrequests.js";

const Recommends = async (req,res)=>{
    const userid = req.user.id;
    try {
        if(!req.user) return res.status(401).json({success:false,msg:"not authorized"})
        const recommend_users = await user_model.find({
            $and:[
                {_id:{$ne:userid}},
                {_id:{$nin:req.user.friends}},
                {isonboarded:true}
            ]
        })

        res.status(200).json({success:true,recommend_users});
    } catch (error) {
        console.log("recommends",error)
        res.status(500).json({success:false,msg:"internal server error"})
    }
}

const Friends = async (req,res)=>{
    const userid = req.user.id;
    try {
        const friends = await user_model.findById(userid).populate('friends','profilepic name location language bio').select('friends');
        res.status(200).json({success:true,friends});
    } catch (error) {
        console.log("error while fetching friends",error);
        res.status(500).json({success:false,msg:"internal server error"});
    }
}

const SendFriendRequest = async (req,res)=>{
    const senderid = req.user.id;
    const receiverid = req.params.id;

    try {
        if(receiverid==senderid) return res.status(401).json({success:false,msg:"cannot send friend request to yourself"});
        if(req.user.friends.includes(receiverid)) return res.status(400).json({success:false,msg:"user is alreday friend"});

        const already_requested = await friend_requests_model.findOne({
            $or:[
                {Sender:senderid,Receiver:receiverid},
                {Sender:receiverid,Receiver:senderid}
            ]
        })

        if(already_requested) return res.status(400).json({success:false,msg:"friend request already sent or received,check your pending requests"});

        const new_friend_request = await friend_requests_model.create({
            Sender:senderid,
            Receiver:receiverid
        });

        res.status(200).json({success:true,msg:"friend request sent",new_friend_request})
    } catch (error) {
        console.log("sending error while friend request",error);
        res.status(500).json({success:false,msg:"internal server error"})     
    }
}

const AcceptFriendRequest = async (req,res)=>{
    const reqid = req.params.id;
    const friendreq = await friend_requests_model.findById(reqid);
    try {
        if(!friendreq) return res.status(404).json({success:false,msg:"no such friend request found"});
        if(friendreq.Receiver.toString()!=req.user.id) return res.status(401).json({success:false,msg:"not authorized to accept this request"});

        friendreq.Status = "Accepted";
        await friendreq.save();

        const sender = await user_model.findByIdAndUpdate(friendreq.Sender, {
            $addToSet: { friends: friendreq.Receiver }
        },{ new: true });

        const receiver = await user_model.findByIdAndUpdate(friendreq.Receiver, {
            $addToSet: { friends: friendreq.Sender }
        },{ new: true });

        res.status(200).json({ success: true, msg: "friend request accepted", sender, receiver });
    } catch (error) {
        console.log("error while accepting friend request",error);
        res.status(501).json({success:false,msg:"internal server error"});
    }
}

const getFriendRequests = async (req,res)=>{
    try {
        const myfriendrequests_pending = await friend_requests_model.find({
            Receiver:req.user.id,
            Status:"pending"
        }).populate('Sender','name profilepic location language');

        const myfriendrequests_accepted = await friend_requests_model.find({
           Sender:req.user.id,
           Status:"Accepted"
        }).populate('Receiver','name profilepic');

        res.status(200).json({success:true,myfriendrequests_pending,myfriendrequests_accepted});
    } catch (error) {
        console.log("error while fetching friend requests",error);
        res.status(500).json({success:false,msg:"internal server error"});
    }
}

const outgoingFriendRequests = async (req,res)=>{
    try {
        const outgoing_friend_requests = await friend_requests_model.find({
            Sender:req.user.id,
            Status:'pending'
        }).populate('Receiver');
        
        res.status(200).json({success:true,outgoing_friend_requests})
    } catch (error) {
        console.log("error while fetching outgoing friend requests",error);   
        res.status(500).json({success:false,msg:"internal server error"});
    }
}



export {Recommends,Friends,SendFriendRequest,AcceptFriendRequest,getFriendRequests,outgoingFriendRequests};
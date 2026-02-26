import mongoose from "mongoose";


const friendRequestModel = new mongoose.Schema(
    {
        sender:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"User",
            required:true,
        },
        recipient:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"User",
            required:true,
        },
        status:{
            type:String,
            enum:["pending","accepted"],
            default:"pending"
        }
    },
    {
        timeStamps:true
    }
);

const FriendRequest = mongoose.model("FriendRequest",friendRequestModel)



export default FriendRequest;
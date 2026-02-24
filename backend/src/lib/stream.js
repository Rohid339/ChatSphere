import {StreamChat} from "stream-chat";
import "dotenv/config";

const apikey = process.env.CHAT_API_KEY;
const apiSecret = process.env.CHAT_API_SECRET;

if(!apikey || !apiSecret){
    console.error("Stream API key or secret key is missing");
}

const streamClient = StreamChat.getInstance(apikey,apiSecret);

export const  upsertStreamUser = async (userData)=>{
    try{
        await streamClient.upsertUsers([userData]);
        return userData;
    }
    catch(error){
        console.error("Error upserting stream user",user);
    }
};

export const generateStreamToken = (userId)=>{
    try{

    }
    catch(error){
        console.error('Error generating stream token',error);
    }
};

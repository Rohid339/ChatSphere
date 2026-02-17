import mongoose from "mongoose";
import "dotenv/config"

export const connectDB= async(req,res)=>{
    try{
        const conn = await mongoose.connect(process.env.MONGO_URI);
        console.log(`MongoDB connected ${conn.connection.host}`);
    }
    catch(error){
        console.log("Error connecting to mongoDB",error);
        process.exit(1)
    }
}
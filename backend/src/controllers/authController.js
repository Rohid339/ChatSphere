import User from "../models/User.js";
import  jwt from "jsonwebtoken";
import { upsertStreamUser } from "../lib/stream.js";

export async function signup(req,res){
    const { email, password, fullName } = req.body;

    try{
        if(!email || !password || !fullName){
            return res.status(400).json({ message:"All fields are required "});
        }

        if(password.length <6 ){
            res.status(400).json({message:"Password must be at least 6 characters "});
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if(!emailRegex.test(email)){
            return res.status(400).json({ message: " Invalid email format "});
        }

        const existingUser = await User.findOne({ email })

        if(existingUser){
            return res.status(400).json({ message: " Email already exists , please use a different one"})
        }

        const idx = Math.floor(Math.random()*100) + 1;
        const randomAvatar = `https://avatar.iran.liara.run/public/${idx}.png`;

        const newUser = await User.create({
            email,
            fullName,
            password,
            profilePic: randomAvatar
        });

        try{
            await upsertStreamUser({
                id: newUser._id.toString(),
                name: newUser.fullName,
                image: newUser.profilePic || "",
            })
        }catch(error){
            console.log("Error creating stream user: ",error);
        }

        const token = jwt.sign({userId:newUser._id}, process.env.JWT_SECRET_KEY,{
            expiresIn:"7d"
        });
        res

    }
    catch(error){
        console.log("Error in sign up controller ", error);
        res.status(500).json({message: "Internal server error"});
    }
}

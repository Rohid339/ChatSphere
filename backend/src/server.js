import express from 'express';
import "dotenv/config";
import cookieParser from "cookie-parser";
import cors from "cors";

import authRoutes from "./router/auth.js";
import chatRoutes from "./router/chatRoute.js";
import userRoutes from "./router/userRoute.js"

import { connectDB } from './lib/db.js';


const app = express();
const port = process.env.PORT;
app.use(express.json());
app.use(cookieParser());

app.use("/auth",authRoutes);
app.use("/users",userRoutes);
app.use("/chat",chatRoutes)


app.listen(port,()=>{
    console.log(`Server is running at ${port}`);
    connectDB();
})
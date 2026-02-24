import express from 'express';
import "dotenv/config";
import authRoutes from "./router/auth.js";
import { connectDB } from './lib/db.js';
import cookieParser from "cookie-parser"

const app = express();
const port = process.env.PORT;
app.use(express.json());
app.use(cookieParser());

app.use("/auth",authRoutes);


app.listen(port,()=>{
    console.log(`Server is running at ${port}`);
    connectDB();
})
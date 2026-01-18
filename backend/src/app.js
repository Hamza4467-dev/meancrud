import express from "express";
import dotenv from "dotenv";
dotenv.config({
    path: './src/config/.env'
})
import connectDB from "./db/db.js";
connectDB();
import studentRoutes from "./routes/student.js";
import morgan from "morgan";
const app=express();

// Middleware
app.use(express.json());
app.use(morgan('dev'));
app.use("/api/students",studentRoutes)

const PORT = process.env.PORT || 3000;
app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
})
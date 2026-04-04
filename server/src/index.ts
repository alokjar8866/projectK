import 'dotenv/config';
import cors from "cors";
import cookieParser from 'cookie-parser';
import express from "express";
import connectDB from './DBconnect/db.js';
const app:express.Application = express();


app.use(cookieParser());
app.use(express.json());
app.use(cors());

connectDB();

app.get('/',(req,res)=>{
    res.send("<h3>Welcome to home</h3>");
})







const PORT = process.env.PORT;
app.listen(PORT,()=>{
    console.log(`Server running on port ${PORT}`)
});


import mongoose from "mongoose";
import dotenv from 'dotenv'
dotenv.config();
// console.log(process.env.DB_URI)
 const connection=mongoose.connect("mongodb://localhost:27017/dalton")
//  
    .then(()=>console.log("MongoDB is connected"))
    .catch((error)=>console.log(error.message));
 
export default connection;

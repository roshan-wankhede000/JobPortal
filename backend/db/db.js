import mongoose from "mongoose";

let connectDB = async(url)=>{
    await mongoose.connect(url)
    console.log("database connected...");
    
}

export default connectDB
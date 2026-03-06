import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    username:{
        type:String,
        required:true,
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true,
    },
  role: {
    type: String,
    enum: ["recruiter", "jobseeker"]
  }
},
{
    timestamps:true
});

let userModel = mongoose.model("User", userSchema);

export default userModel
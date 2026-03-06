import userModel from "../model/userModel.js"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
let userRegister = async(req,res)=>{
    try {
        
        let {username,email, password,role} = req.body

        console.log(req.body);
        
        let user = await userModel.findOne({email})
          if (user) {
            return res.status(200).json({
                massage:"you are already registered with use please Login."
            }) 
          }
          let hashPassword = await bcrypt.hash(password,10)

          let newuser = await userModel.create({
            username,email, password:hashPassword,role
          })

          let token = jwt.sign({
            userid:newuser._id,
            useremail:newuser.email,
            userrole:newuser.role
          },
          process.env.SECRET_KEY,{expiresIn:"1d"}) // s m h d y

res.cookie("token", token, {
  httpOnly: true,
  secure: false,   
  maxAge: 24 * 60 * 60 * 1000 // 1 day
});


console.log("gajajan log");

return res.status(201).json({
    user:newuser,
    massage:"Registration has been succeessfully."
})

    } catch (error) {
        console.log(error);
        
        return res.status(500).json({
            massage:"registration failed"
        })
    }
}


let userLogin = async(req,res)=>{
    try {
        
        let {email,password} = req.body
        
         let user = await userModel.findOne({email})
         console.log(user);
         
          if (!user) {
            return res.status(200).json({
                message:"you are not registered with use please Register."
            }) 
          }

          let comparePassword = await bcrypt.compare(password,user.password)
          console.log(comparePassword);
          
          if (!comparePassword) { 
            return res.status(200).json({
                message:"invalied Credentials"
            }) 
        }

        let token = jwt.sign({
            userid:user._id,
            useremail:user.email,
            userrole:user.role
        },process.env.SECRET_KEY,{ 
            expiresIn:"1d"
        })

        res.cookie("token",token,{
            httpOnly:true,
            // sameSite:"strict",
            secure:false,
            maxAge: 24 * 60 * 60 * 1000
        })

        if(user.role == 'recruiter'){
            return res.status(200).json({
            token:token,
            role:user.role,
            massage:"Login successfully."
        })
        }else{
            return res.status(200).json({
            token:token,
            massage:"Login successfully."
        })
        }

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message:"Login Failed token is missing"
        })
    }
}


export {userRegister,userLogin}
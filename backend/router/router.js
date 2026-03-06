import express from "express"
import multer from "multer"
let route = express.Router()
import {userLogin, userRegister} from "../controller/userController.js"
import { postJob, getJob } from "../controller/jobController.js"
// import authMiddleware from "../middleware/auth.js"

let storage = multer.diskStorage({
    destination:function(req,file,cd){
             cd(null,"./uploads")
    },
    filename:function(req,file,cb){
           let name = Date.now() + "-" + file.originalname
           cb(null,name)
    }
})
let upload = multer({storage:storage})


route.post("/userRegister",upload.single("image"),userRegister)
route.post("/userLogin",userLogin)
route.post("/post-job", postJob);
route.get("/get-job",getJob);

export default route
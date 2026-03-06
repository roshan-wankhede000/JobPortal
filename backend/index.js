import express from "express"
import dotenv from "dotenv"
import cors from "cors"
import connectDB from "./db/db.js"
import route from "./router/router.js"
import cookieParser from "cookie-parser"
let app = express()
dotenv.config()

app.use("./uploads", express.static("uploads"))
app.use("./post", express.static("post"))
app.use(express.urlencoded({extended:true}))
app.use(express.json())
app.use(cookieParser())
app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}
))
app.use("/api",route)

app.listen(process.env.PORT,()=>{
connectDB(process.env.MONGO_URL)
console.log("Server Running...");
})

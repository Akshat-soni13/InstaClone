// create server here 
const express = require("express")
const cookiePaser = require("cookie-parser")
const app = express();
app.use(express.json())
app.use(cookiePaser())
const cors =require("cors")
// Require Routes

const authRouter = require("./routes/auth.routes");
const postRouter = require("./routes/post.routes")
const userRouter = require("./routes/user.routes")

app.use(cors({
    credentials:true,
    origin:"http://localhost:5173"
}))

// Uses OF Routes

// post: /api/auth/reister 
app.use("/api/auth",authRouter)

// post: /api/post/
app.use("/api/post",postRouter)

// post: /api/user
app.use("/api/users",userRouter)



module.exports = app;
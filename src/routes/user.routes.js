const express = require("express")
const userRouter = express.Router();
const userContoller  = require("../controllers/user.controller");
const identifyUser = require("../middleware/identidyUser.middleware");



userRouter.post("/follow/:username",identifyUser,userContoller.FollowController)
userRouter.post("/unfollow/:username",identifyUser,userContoller.unFollowUser)
userRouter.post("/follow-request/:username",identifyUser,userContoller.SendFollowRequest)
userRouter.get("/getPending-request",identifyUser,userContoller.GetPendingRequestController)
// patch used becauase only some chiz hnage karni ho 
userRouter.patch("/Accept-request/:id",identifyUser,userContoller.AcceptRequestController)
userRouter.patch("/RejectRequest/:id",identifyUser,userContoller.RejectFollowRequest)


module.exports = userRouter



const followModel = require("../models/follow.model")
const userModel = require("../models/user.model")


// below controller work same as normal follow 
async function FollowController(req,res){
    const followerName=req.user.username
    const followeeName= req.params.username

    // check whether user Exist in our databse that we have to follow

    const isFollowedExist= await userModel.findOne({
        username : followeeName
    })

    if(!isFollowedExist)
    {
        return res.status(404).json({
            message:"User You are Trying to Follow do not exist "
        })
    }

    if(followeeName==followerName)
    {
        res.status(400).json({
            message:"You Cant Follow YourSelf "
        })
    }

    const isAlreadyFollowing = await followModel.findOne({
        follower:followerName,
        followee:followeeName
    })

    if(isAlreadyFollowing)
    {
      return   res.status(200).json({
        message:"You are Already Following  "+`${followeeName}`
        })
    }

    const followRecord = await  followModel.create({
        follower:followerName,
        followee:followeeName
    })



    res.status(201).json({
        message:`Your are Now Following ${followeeName} `,
        follow: followRecord
    })

}

async function unFollowUser(req,res)
{
    const followerName= req.user.username;
    const followeeName = req.params.username;

    const isUserFollowing = await followModel.findOne({
        follower:followerName,
        followee:followeeName
    })

    if(!isUserFollowing)
    {
        return res.status(200).json({
            message:`You are not following ${followeeName}`
        })
    }

    await followModel.findByIdAndDelete(isUserFollowing._id)

    res.status(200).json({
        message:`you Have Unfollowed ${followeeName}`
    })

}


async function SendFollowRequest(req,res)
{

    const follower = req.user.username
    const followee = req.params.username

    const isFollowedExist= await userModel.findOne({
        username : followee
    })

    if(!isFollowedExist)
    {
        return res.status(404).json({
            message:"User You are Trying to Follow do not exist "
        })
    }

    if(follower==followee)
    {
        return res.status(400).json({
            message:"You cant folllow Yourself"
        })

    }

    const AlreadyFriend= await followModel.findOne({
        follower:follower,
        followee:followee
    })

    if(AlreadyFriend)
    {
        return res.status(400).json({
            message:"You cant followe Back Alreaady Friend"
        })
    }

  const followRecord = await  followModel.create({
        follower:follower,
        followee:followee
    })



    res.status(201).json({
        message:`Your are Now Following ${followee} `,
        follow: followRecord
    })

}

async function GetPendingRequestController(req,res)
{
    const username = req.user.username

    const pendingRequests= await followModel.find({
        followee:username,
        status:"pending",
    })

    res.status(200).json({
        message:"Your Pending Request=>",
        request:pendingRequests
    })
}

async function AcceptRequestController(req,res)
{
    const username= req.user.username
    const requestId = req.params.id

    const request = await followModel.findById(requestId)

    if(!request)
    {
        return res.status(401).json({
            message:"Follow Request Not found"
        })
    }

    request.status ="accepted"
    // NOW TO UPDATE DOCUMENT IN MONGOdB

    await request.save()

    res.status(200).json({
        message:"Follow Request Accepted",
        request
    })

}

async function RejectFollowRequest(req,res)
{
    const requestId = req.params.id
    const username = req.user.username

    const request = await followModel.findById(requestId)



    if(!request)
    {
        return res.status(404).json({
            message:"Follow request not found"
        })
    }

    if(request.followee !== username)
    {
        return res.status(403).json({
            message:"You are not allowed to reject this request"
        })
    }

    if(request.status=="accepted")
    {
        return res.status(401).json({
            message:"You cant Reject Request That you already Accepted"
        })
    }

    request.status = "rejected"
    await request.save()

    res.status(200).json({
        message:"Follow request rejected",
        request
    })
}


module.exports=
{
    FollowController,
    unFollowUser,
    SendFollowRequest,
    GetPendingRequestController,
    AcceptRequestController,
    RejectFollowRequest
}
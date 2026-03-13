const postModel = require("../models/post.model")
const multer = require("multer")
const ImageKit = require("@imagekit/nodejs")
const {toFile} = require("@imagekit/nodejs")
const jwt = require("jsonwebtoken")
const likeModel = require("../models/like.model")

const imageKit = new ImageKit({
    privateKey:process.env.IMAGE_PRIVATE_KEY
})

// only woh user create karna chaiya jiska token valid ho 


async  function  createPosController (req,res) {
    // console.log(req.body,req.file)
   if(!req.file){
           return res.status(400).json({
               message:"Image not provided"
           })
       }
   

    const file = await imageKit.files.upload({
        file: await toFile(Buffer.from(req.file.buffer),"file"),
        fileName:"Test",
        // fileName:req.file.originalname for original name 
        folder:"Cohrt2_InstaClone_Posts"

    })

    const post = await postModel.create({
        caption: req.body.caption,
        imgUrl:file.url,
        user:decoded.id
    })

    res.status(201).json({
        message:"Post created Succesfully ",
        post
    })
    // res.send(file)
}

async function getPostCOntroller(req,res){

   
    const userId = req.user.id
    // belopw ka matlab  user ka id jaha post pe match hoga woh return karegqa 

    const posts = await postModel.find({
        user:userId
    })

    res.status(200).json({
        message:"Post Fectched Succesfully",
        posts
    })



}

async function getPostDetails(req,res)
{
    

    const userId = req.user.Id 
    const postId = req.params.postId

    const post = await postModel.findById(postId)

    if(!post)
    {
        res.status(404).json({
            message:"Post Not Found"
        })
    }

    const isValidUser = post.user.toString() === userId
    // above toString object ID ko string me karega usko  user id se match kareag jo alreasy string me hi hai 
    

    if(!isValidUser)
    {
        return res.status(403).json({
            message:"Forbidden COntent "

        })
    }

    return res.status(200).json({
        messsage:"Post Fetched Succesfully",
        post
    })

}

async function likePostContoller(req,res)
{
    const username = req.user.username
    const postId = req.params.postid


    const post = await postModel.findById(postId)
    if(!post)
    {
        return res.status(404).json({
            message:"Post Not found"
        })
    }

    const like = await likeModel.create({
        post:postId,
        user:username
    })
    res.status(200).json({
        message:"Post Liked Succesfully",
        like
    })

}

async function FetchFeederContoller(req,res)
{

    const user = req.user
    const postsData = await postModel.find().populate("user").lean();

const posts = await Promise.all(
  postsData.map(async (post) => {
    const isliked = await likeModel.findOne({
      user: user.username,
      post: post._id
    });

    post.isliked = Boolean(isliked);
    return post;
  })
);


//     post.isliked = Boolean(isliked);
//     return post;
//   })
    // const posts = await Promise.all(await postModel.find().populate("user")
    // .lean()).map(async (post)=>{
    //     const isliked = await likeModel.findOne({
    //         user:user.username,
    //         post:post._id
    //     })
    //     post.isliked = Boolean(isliked)
    //     return post
    // })
    
    res.status(200).json({
        message:"Posts fetched Succesfully",
        posts
    })
    
}

module.exports = {createPosController,getPostCOntroller,getPostDetails,likePostContoller,FetchFeederContoller}
const expres = require("express")
const postRouter = expres.Router()
const postController = require("../controllers/post.cmtroller")
const multer = require("multer")
const upload = multer({storage:multer.memoryStorage() })
const ImageKit = require("@imagekit/nodejs")
const identifyUser = require("../middleware/identidyUser.middleware")


// for post we have to check if token user have then only can create post
// upload.single("image") this is use to receive image from frontend and make sure sedn file name is rightr on argument 
// for multiple file use upload.array for many files and in controller use req.files 

postRouter.post("/",upload.single("image"),identifyUser,postController.createPosController)
postRouter.get("/",identifyUser,postController.getPostCOntroller)
postRouter.get("/details/:postId",identifyUser,postController.getPostDetails)

/**
 * @route Post/api/posts/like:postid
 * @description like a post with the id providede in the request params 
 */

postRouter.post("/like/:postid",identifyUser,postController.likePostContoller)

// get ap/ get all post of user only 

postRouter.get("/fetchFeeder",identifyUser,postController.FetchFeederContoller)


module.exports = postRouter 
const mongoose= require("mongoose")

const postSchema= new mongoose.Schema({
    caption:{
        type:String,
        default:""
    },
    imgUrl:{
        type:String,
        required :[ true, "Image Url Required for creating post "]
    },
    user:{
        ref:"users",
        type:mongoose.Schema.Types.ObjectId,
        required:[true,"User ID required For post Creation"]
    }


})

const postModel = mongoose.model("post",postSchema)

module.exports = postModel
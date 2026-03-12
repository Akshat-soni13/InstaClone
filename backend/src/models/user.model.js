const mongoose = require("mongoose")

const userSchema = new mongoose.Schema({
     username:{
        type:String,
        unique:[true,"User name already exist"],
        required:[true , "User name is required"]
     },

     email: {
        type : String,
        unique : [ true , "Email Already Exist "],
        required : [true ,"Email is required"]
     },
     password  :{
        type: String,
        required :[true ,"password is required"],
        select:false
     },
     bio:String,
     profileImage:{
        type:String,
        default:"https://ik.imagekit.io/pgu61egn5l/user.webp"
     },
   //   followers:[
   //   {
   //     type:mongoose.Schema.Types.ObjectId,
   //     ref :"users"
   //   }
   //   ],
   //   following : [{
   //    type:mongoose.Schema.Types.ObjectId,
   //     ref :"users"

   //   }]
  
})

const userModel = mongoose.model("user",userSchema)

module.exports = userModel

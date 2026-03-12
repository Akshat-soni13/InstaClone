// in this we write callback that use in api 
const userModel = require("../models/user.model");
const crypto = require("crypto")
const jwt = require("jsonwebtoken")
const bcrypt = require("bcryptjs")
async function RegsiterController(req,res)
{

    const {email,username, password,bio,profileImage}=req.body;

 
//  below 2 code me 2 baar call kar raha hai ek baar email and ek baar usernmae se check kar raha hai par ham ek sath bhi kar sakt use of or 
//     const isUserExistByEmail = await userModel.findOne({email})

//     if(isUserExistByEmail)
//     {
//         return res.send(409).json({
//             message:"User Already Exist"
//         })
//     }
// // User.findOne({ username: username })//syntax of find one in mongoose
//     const isUserExistByUsername = await userModel.findOne({username})
       
//     if(isUserExistByUsername)
//         {
//             return res.send(409).json({
//                 message:"User Already Exist By user name"
//             })
//         }

// => Above code again
 
    const isUserAlreadyExist = await userModel.findOne({
        $or:[
            {username},
            {email}
        ]
    })

    if (isUserAlreadyExist)
    {
        return res.status(409).json({
            message:"User Already Exist" +(isUserAlreadyExist.email== email ? "Email ALready Exist":"Usernmae Already Exist")

        })
    }

    // now hash password

    // md5 or sha256 why we use any  when we use crypto library ?
    const hash= await  bcrypt.hash(password,10)

    const user= await userModel.create({
        username,
        email,
        bio,
        profileImage,
        password:hash
})

// now create token 


    const token = jwt.sign({
        id:user._id,
        username:user.username

    },process.env.JWT_SECRET,{expiresIn:"1d"})

    res.cookie("token",token)
    res.status(201).json({
        message:"User Register Succesfuly",
        // note kabh bhi response me server se client ke side me password send nahi karata 
        user:{
            email:user.email,
            username:user.username,
            bio:user.bio,
            profileImage:user.profileImage
        }
    })
}

async function LoginController(req,res)
{
    
    
        const {username,email,password} = req.body
    
        // username and password
        // or 
        //email or password 
        // ye dono se login honac chaiya 
    const user= await userModel.findOne({
    $or:[
            {
                // /condition
                username:username
            },
            {
                // condition    
                email:email
            }
        ]      
    }).select("+password")
        
    if(!user){
            return res.status(404).json({
                message:"USer not Found"
            })
        }
    
    // now check password by convert again into hash 
    
    
    
    const isPasswordValid = await bcrypt.compare(password,user.password)
    
    if (!isPasswordValid)
    {
        return res.status(401).json({
            message:"Password Invalid"
        })
    }
    
    const token = jwt.sign(
        {id:user._id,
        username:user.username
        }
        ,
        process.env.JWT_SECRET,
        {expiresIn:"1d"}
    )
    
    res.cookie("token",token)
    
    res.status(200)
    .json({
        message:"User Logged In succesfully",
        user:{
            username: user.username,
            email:user.email,
            bio:user.bio,
            profileImage:user.profileImage
        }
    })
}

async function  getMeController(req,res) {
    
    const userID= req.user.id

    const user = await userModel.findById(userID)

    if(!user)
    {
        return res.status(404).json({
            message:"User Not FOund"
        })
    }

    res.status(200).json({
        user:{
            username:user.username,
            email: user.email,
            bio: user.bio,
            profileImage: user.profileImage
        }
    })

}

module.exports=
{
    RegsiterController,
    LoginController,
    getMeController
}
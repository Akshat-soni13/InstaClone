// this is use to connect with database code 
const mongoose = require("mongoose")

async function connectToDb()
{
   await mongoose.connect(process.env.MONGO_URI)
    console.log("Connected to MOngodb")
}

module.exports = connectToDb
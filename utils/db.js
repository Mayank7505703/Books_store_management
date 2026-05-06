const mongoose = require("mongoose")
require("dotenv").config()
const connection = async()=>{
  try{
    const URI = process.env.MONGO_URI;
    const conn = await mongoose.connect(URI)
    console.log("Mongodb connected successfully")
  }
  catch(err){
    console.log("Error in connecting to mongoDb", err)
  }
}
module.exports=connection;
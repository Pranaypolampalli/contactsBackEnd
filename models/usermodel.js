const mongoose=require("mongoose");
const { unique } = require("next/dist/build/utils");

const UserSchema=mongoose.Schema({
    name:{
        type:String,
        required:[true,"please add the user name"],
    },
    email:{
        type:String,
        required:[true,"please add the user email"],
        unique:[true,"email existed"]
    },
    password:{
        type:String,
        required:[true,"please add user password"]
    }
},
{
    timestamps:true,
})

module.exports=mongoose.model("User",UserSchema)
const asynchandler=require("express-async-handler");
const jwt=require("jsonwebtoken");
const { default: next } = require("next");

const validateToken=asynchandler(async (req,res,next)=>{
let token;
let authheader= req.headers.Authorization || req.headers.authorization ;

if(authheader && authheader.startsWith("Bearer")){
   
    token=authheader.split(" ")[1];
    jwt.verify(token,process.env.ACCESS_CONTROL_TOKEN,(err,decoded)=>{
        if(err){
            res.status(400);
            throw new Error("error");
        }
        
        req.user=decoded.user;
        next();
    });
    if(!token){
        res.status(400);
        throw new Error("user not authorised");

    }


}


})

module.exports = validateToken;
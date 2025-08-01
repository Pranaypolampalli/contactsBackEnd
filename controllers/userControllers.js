const asynchandler=require("express-async-handler");
const User=require("../models/usermodel");
const bcryptjs=require("bcryptjs");
const jwt=require("jsonwebtoken");


const register=asynchandler( async (req,res)=>{
    const {name,email,password}=req.body;
    if(!name||!email||!password){
        res.status(400);
        throw new Error("all fields are mandatory");
    }
    const check= await User.findOne({email});
    if(check){
        res.status(400);
        throw new Error("user already exist");

    }
   const hashpwd=await bcryptjs.hash(password,10);
   console.log(hashpwd);
   const user= await User.create({
    name,
    email,
    password:hashpwd,
   })
   console.log(`user registered successfully ${user}`);
   res.status(201).json({name:user.name,email:user.email});

} )
const loginuser= asynchandler( async (req,res)=>{
    const{email,password}=req.body;
    if(!email||!password){
        res.status(400);
        throw new Error("all fields are mandatory");
    }
    const user= await User.findOne({email});
    if(user&&(await bcryptjs.compare(password,user.password))){
        const accesstoken= await jwt.sign({
            user:{
                name:user.name,
                email:user.email,
                id:user.id
            }
        },
        process.env.ACCESS_CONTROL_TOKEN,
        {
            expiresIn:"10m",
        }
    
    )
    res.status(201).json({accesstoken});
    }
    else{
        res.status(400);
        throw new Error("incorrect user and password");

    }

    
})

const current= asynchandler( async (req,res)=>{
    res.json(req.user);
})

  
module.exports ={register,loginuser,current }
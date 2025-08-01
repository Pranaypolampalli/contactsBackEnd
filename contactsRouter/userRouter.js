const express=require("express");
const router=express.Router();
const {register,loginuser,current}=require("../controllers/userControllers");
const validateToken=require("../middleware/validateToken")

router.post("/register",register);

router.get("/login",loginuser);
router.get("/current",validateToken, current);




module.exports=router;
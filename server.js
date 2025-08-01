const express=require("express");
const dotenv=require("dotenv").config();
const errorHandler=require("./middleware/errorHandler");
const dbconnection = require("./CONFIG/dbconnection");

dbconnection();
const app=express();

const port=process.env.PORT||5000;

//app.get("/api/contacts",(req,res)=>{
  //  res.status(200).json({express :"im started"});
//})
app.use(express.json());
app.use("/api/contacts",require("./contactsRouter/router"));
app.use("/api/users",require("./contactsRouter/userRouter"))
app.use(errorHandler);

app.listen(port,()=>{
console.log(`server is running on port ${port}`);


});


const expressAsyncHandler = require("express-async-handler");
const Contact=require("../models/contactmodel")

const asynchandler=expressAsyncHandler;

const getcontacts= asynchandler( async (req,res)=>{
    const contacts= await Contact.find({user_id:req.user.id})
   
    res.status(200).json(contacts);
   
});

const createcontact= asynchandler(async (req,res)=>{
    console.log("the body is ",req.body);
    const {name,email,phone}=req.body;
    if(!name||!email||!phone){
        res.status(404);
        throw new Error("all fields are mandatory");
        
    }
    const contacts=await Contact.create({
        name,email,phone,
        user_id:req.user.id,
    })
    res.status(200).json(contacts);
});

const deletecontact = asynchandler(async (req, res) => {
    const contacts = await Contact.findByIdAndDelete(req.params.id);

    // If the contact is not found, return 404
    if (!contacts) {
        res.status(404);
        throw new Error("Contact not found");
    }

    // Send a success response
    res.status(200).json({ message: "Contact deleted successfully", contact: contacts });
});

const updatecontact=asynchandler(async (req,res)=>{
    const contacts= await Contact.findByIdAndUpdate(
        req.params.id,
        req.body,
        {new:true}
    )


    res.status(200).json(contacts);
});
const getcontact=asynchandler(async (req,res)=>{
    const contacts=await Contact.findById(req.params.id)
    res.status(200).json(contacts);
})

module.exports = {getcontacts,createcontact,deletecontact,updatecontact,getcontact}
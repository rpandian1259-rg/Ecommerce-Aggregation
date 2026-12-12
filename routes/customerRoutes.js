
const express = require("express");
const router = express.Router();

const Customer = require("../models/Customer");


//customer create
router.post("/",async(req,res)=>{
    try{
        const customer = await Customer.create(req.body);
        
        res.status(201).json({
            success:true,
            message:"Customer created successfully",
            data:customer
        })
    }catch(error){
        res.status(400).json({
            success:false,
            message:error.message
        })
    }
});
module.exports =router;
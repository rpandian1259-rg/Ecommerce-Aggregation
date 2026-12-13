
const express = require("express");
const router = express.Router();

const Customer = require("../models/Customer");


//====================================================
//create new customer
//====================================================
router.post("/",async(req,res)=>{
    try{
        //save request data in database
        const customer = await Customer.create(req.body);
        
        //send created customer back
        res.status(201).json({
            success:true,
            message:"Customer created successfully",
            data:customer
        })
    }catch(error){
        //send error if customer cannot be created
        res.status(400).json({
            success:false,
            message:error.message
        })
    }
});
module.exports =router;

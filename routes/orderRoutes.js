const express = require("express");
const router = express.Router();

const Order = require("../models/Order");

//====================================================
//create new order
//====================================================
router.post("/",async(req,res)=>{
    try{
        //save request data in database
        const order = await Order.create(req.body);

        //send created order back
        res.status(201).json({
            success:true,
            message:"Order created successfully",
            data:order
        })
    }catch(error){
        //send error if order cannot be created
        res.status(400).json({
            success:false,
            message:error.message
        })
    }
});

module.exports = router;

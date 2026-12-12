const express = require("express");
const router = express.Router();

const Order = require("../models/Order");

//order create
router.post("/",async(req,res)=>{
    try{
        const order = await Order.create(req.body);

        res.status(201).json({
            success:true,
            message:"Order created successfully",
            data:order
        })
    }catch(error){
        res.status(400).json({
            success:false,
            message:error.message
        })
    }
});

module.exports = router;

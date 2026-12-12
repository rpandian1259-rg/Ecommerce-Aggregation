const express = require("express");
const router = express.Router();

const Product = require("../models/Product");

//Products create
router.post("/",async(req,res)=>{
    try{
        const product = await Product.create(req.body);

        res.status(201).json({
            success:true,
            message:"Product created successfully",
            data:product
        })

    }catch(error){
        res.status(400).json({
            success:false,
            message:error.message
        })
    }
});


module.exports =router;
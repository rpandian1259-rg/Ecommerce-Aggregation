const express = require("express");
const router = express.Router();

const Product = require("../models/Product");

//====================================================
//create new product
//====================================================
router.post("/",async(req,res)=>{
    try{
        //save request data in database
        const product = await Product.create(req.body);

        //send created product back
        res.status(201).json({
            success:true,
            message:"Product created successfully",
            data:product
        })

    }catch(error){
        //send error if product cannot be created
        res.status(400).json({
            success:false,
            message:error.message
        })
    }
});


module.exports =router;

const mongoose = require("mongoose");

//product data format for database
const productSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    category:{
        type:String,
        required:true
    },
    price:{
        type:Number,
        required:true
    },
    stock:{
        type:Number,
        required:true
    }
},{timestamps:true}
);

//make Product model from product schema
const Product = mongoose.model("Product",productSchema);

module.exports = Product;

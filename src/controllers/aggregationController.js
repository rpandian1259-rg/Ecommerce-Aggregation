const Product = require("../models/Product");
const Order = require("../models/Order");




//====================================================
//count total products
//====================================================
const totalProducts = async (req, res, next) => {
    try {

        const result = await Product.aggregate([
            {
                $group: {
                    _id: null,
                    totalProducts: {
                        $sum: 1
                    }
                }
            }

        ])

       res.status(200).json({
        success:true,
        data:result
       })

    } catch (error) {
        next(error);
    }
};


//====================================================
//count products category wise
//====================================================
const categoryWiseCount = async (req, res, next) => {
    try {


        const result = await Product.aggregate([{
            $group: {
                _id: "$category",
                totalProducts: { $sum: 1 }
            }
        }])
        res.status(200).json({
        success:true,
        data:result
       })
       

    } catch (error) {
        next(error)
    }
};


//====================================================
//find average price category wise
//====================================================
const averagePrice = async (req, res, next) => {
    try {

        const result = await Product.aggregate([
            {
                $group: {
                    _id: "$category",
                    avg: { $avg: "$price" }
                }
            }
        ])
        res.status(200).json({
        success:true,
        data:result
       })
       
    } catch (error) {
        next(error)
    }
};


//====================================================
//find highest price product
//====================================================
const highestPrice = async (req, res, next) => {
    try {

        const result = await Product.aggregate([
            { $sort: { price: -1 } },
            { $limit: 1 }

        ]);
        res.status(200).json({
        success:true,
        data:result
       })
       
    } catch (error) {
        next(error)
    }
};


//====================================================
//find lowest price product
//====================================================
const lowestPrice = async (req, res, next) => {
    try {

        const result = await Product.aggregate([
            { $sort: { price: 1 } },
            { $limit: 1 }
        ]);
        res.status(200).json({
        success:true,
        data:result
       })
       
    } catch (error) { next(error) }
};


//====================================================
//calculate total revenue
//====================================================
const totalRevenue = async (req, res, next) => {
    try {

        const total = await Order.aggregate([
            {
                $group: {
                    _id: null,
                    totalRevenue: { $sum: "$totalAmount" }
                }
            }
        ]);
        res.status(200).json({
        success:true,
        data:total
       })
       
    } catch (error) { next(error) }
};



//====================================================
//find category wise total orders and total quantity
//====================================================
const categoryWiseOrders = async (req, res, next) => {
    try {

        const result = await Order.aggregate([
            { $unwind: "$product" },
            {
                $lookup: {
                    from: "products",
                    localField: "product.productId",
                    foreignField: "_id",
                    as: "productDetails"
                }
            },
            { $unwind: "$productDetails" },
            {
                $group: {
                    _id: "$productDetails.category",
                    orderIds: { $addToSet: "$_id" },
                    totalQuantity: { $sum: "$product.quantity" }
                }
            },
            {
                $project: {
                    _id: 0,
                    category: "$_id",
                    totalOrders: { $size: "$orderIds" },
                    totalQuantity: 1
                }
            }
        ]);
        res.status(200).json({
            success: true,
            data: result
        });
    } catch (error) {
        next(error);
    }
};


//====================================================
//find best selling product using unwind group sum and sort
//====================================================
const bestSelling = async (req, res, next) => {
    try {

        const result = await Order.aggregate([
            { $unwind: "$product" },
            {
                $group: {
                    _id: "$product.productId",
                    totalQuantity: {
                        $sum: "$product.quantity"
                    }

                }
            },
            {
                $sort: {
                    totalQuantity: -1
                }
            }
        ])
        res.status(200).json({
        success:true,
        data:result
       })
       
    } catch (error) {
        next(error)
    }
};


//====================================================
//count delivered and cancelled orders
//====================================================
const orderStatusCount = async (req, res, next) => {
    try {

        const result = await Order.aggregate([
            {
                $match: {
                    status: {
                        $in: ["Delivered", "Cancelled"]
                    }
                }
            },
            {
                $group: {
                    _id: "$status",
                    totalOrder: { $sum: 1 }
                }
            }
        ])
        res.status(200).json({
        success:true,
        data:result
       })
       
    } catch (error) {
        next(error)
    }
};


//====================================================
//find customer total orders and total spend
//====================================================
const customerPurchaseReport = async (req, res, next) => {
    try {

        const result = await Order.aggregate([
            {
                $lookup: {
                    from: "customers",
                    localField: "customerId",
                    foreignField: "_id",
                    as: "customer"
                }

            },
            { $unwind: "$customer" },
            {
                $group: {
                    _id: "$customer._id",
                    customerName: { $first: "$customer.name" },
                    totalOrder: { $sum: 1 },
                    totalSpend: { $sum: "$totalAmount" }
                }
            },
            {
                $project: {
                    _id: 0,
                    customerName: 1,
                    totalOrder: 1,
                    totalSpend: 1
                }
            }
        ])
        res.status(200).json({
        success:true,
        data:result
       })
       
    } catch (error) {
        next(error)
    }
};

module.exports = {
    totalProducts, customerPurchaseReport, orderStatusCount
    , bestSelling, categoryWiseOrders, totalRevenue, lowestPrice, highestPrice, averagePrice, categoryWiseCount
};

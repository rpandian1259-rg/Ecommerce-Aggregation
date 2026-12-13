require("dotenv").config();
const connectDB = require("../config/db");
const Product = require("../models/Product");
const Order = require("../models/Order");

//====================================================
//count total products
//====================================================
const totalProducts = async () => {
    try {
        await connectDB();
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
        console.log("total Product :", result)
    } catch (error) {
        console.log(error);
    }
};
totalProducts();
//====================================================
//count products category wise
//====================================================
const categoryWiseCount = async () => {
    try {
        await connectDB();

        const result = await Product.aggregate([{
            $group: {
                _id: "$category",
                totalProducts: { $sum: 1 }
            }
        }])

    } catch (error) {
        console.log(error)
    }
};
categoryWiseCount();

//====================================================
//find average price category wise
//====================================================
const averagePrice = async () => {
    try {
        await connectDB();
        const result = await Product.aggregate([
            {
                $group: {
                    _id: "$category",
                    avg: { $avg: "$price" }
                }
            }
        ])
    } catch (error) {
        console.log(error)
    }
};
averagePrice();

//====================================================
//find highest price product
//====================================================
const higestPrice = async () => {
    try {
        await connectDB();
        const result = await Product.aggregate([
            { $sort: { price: -1 } },
            { $limit: 1 }

        ]);
    } catch (error) {
        console.log(error)
    }
};
higestPrice();

//====================================================
//find lowest price product
//====================================================
const lowestPrice = async () => {
    try {
        await connectDB();
        const result = await Product.aggregate([
            { $sort: { price: 1 } },
            { $limit: 1 }
        ]);
    } catch (error) { console.log(error) }
};
lowestPrice();

//====================================================
//calculate total revenue
//====================================================
const totalRevenue = async () => {
    try {
        await connectDB();
        const total = await Order.aggregate([
            {
                $group: {
                    _id: null,
                    totalRevenue: { $sum: "$totalAmount" }
                }
            }
        ]);
    } catch (error) { console.log(error) }
};
totalRevenue();

//====================================================
//find customer wise total orders
//====================================================
const categoryWiseOrders = async () => {
    try {
        await connectDB();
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
                    totalOrders: { $sum: 1 }
                }
            },
            {
                $project: {
                    _id: 0,
                    customerId: "$_id",
                    customerName: 1,
                    totalOrders: 1

                }
            }

        ]);
    } catch (error) {
        console.log(error)
    }
};
categoryWiseOrders();

//====================================================
//find best selling product using unwind group sum and sort
//====================================================
const bestSelling = async () => {
    try {
        await connectDB();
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
    } catch (error) {
        console.log(error)
    }
};
bestSelling();

//====================================================
//count delivered and cancelled orders
//====================================================
const orderStatusCount = async () => {
    try {
        await connectDB();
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
    } catch (error) {
        console.log(error)
    }
};
orderStatusCount();

//====================================================
//find customer total orders and total spend
//====================================================
const CustomerPurchaseReport = async () => {
    try {
        await connectDB();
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
    } catch (error) {
        console.log(error)
    }
};
CustomerPurchaseReport();

require("dotenv").config();
const connectDB = require("../config/db");
const Product = require("../models/Product");
const Order = require("../models/Order");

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

//categoryWiseCount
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

//avgerage queries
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

//sort and limit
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

//lowest Price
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

//total revenue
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

//customer wise total orders
const categoryWiseOrders = async () => {
    try {
        await connectDB();
        const result = await Order.aggregate([
            {
                $lookup: {
                    from: "customer",
                    localField: "customer_id",
                    foreignField: "_id",
                    as: "customer"
                }
            },
            { $unwind: "$customer" },
            {
                $group: {
                    _id: "$customer_id"
                },
                totalOrders: { $sum: 1 }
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
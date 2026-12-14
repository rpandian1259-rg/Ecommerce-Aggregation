const express = require("express");
const router = express.Router();
const {
    totalProducts,
    categoryWiseCount,
    averagePrice,
    highestPrice,
    lowestPrice,
    totalRevenue,
    categoryWiseOrders,
    bestSelling,
    orderStatusCount,
    customerPurchaseReport
} = require("../controllers/aggregationController");
// Product Aggregation

router.get("/total-products", totalProducts);
router.get("/category-wise-count", categoryWiseCount);
router.get("/average-price", averagePrice);
router.get("/highest-price", highestPrice);
router.get("/lowest-price", lowestPrice);

// Order Aggregation
router.get("/total-revenue", totalRevenue);
router.get("/category-wise-orders", categoryWiseOrders);
router.get("/best-selling", bestSelling);
router.get("/order-status-count", orderStatusCount);
router.get("/customer-purchase-report", customerPurchaseReport);

module.exports=router;

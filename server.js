require("dotenv").config();
const express = require("express");
const connectDB = require("./config/db");
const app = express();
const productRouter = require("./routes/productRoutes");
const customerRouter = require("./routes/customerRoutes");
const orderRouter = require("./routes/orderRoutes");

//middleware
app.use(express.json());

//mongo DB connection
connectDB();

//router connection
app.use("/api/products",productRouter);
app.use("/api/customer",customerRouter);
app.use("/api/order",orderRouter);

app.get("/", (req, res) => {
  res.send("E-commerce Aggregation API Running");
});

const PORT = process.env.PORT || 5000;

//server start
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

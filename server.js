require("dotenv").config();
//load express and project files
const express = require("express");
const connectDB = require("./config/db");
const app = express();
const productRouter = require("./routes/productRoutes");
const customerRouter = require("./routes/customerRoutes");
const orderRouter = require("./routes/orderRoutes");
const aggregateRouter = require("./controller/aggregateController")

//====================================================
//read json data from request body
//====================================================
app.use(express.json());

//====================================================
//connect app to mongo DB
//====================================================
connectDB();

//====================================================
//connect routes with api url
//====================================================
app.use("/api/products",productRouter);
app.use("/api/customer",customerRouter);
app.use("/api/order",orderRouter);
app.use("/api/aggregation",aggregateRouter);

//Global Error Handler (Always Last)
app.use(errorMiddleware);

app.get("/", (req, res) => {
  //show api is running
  res.send("E-commerce Aggregation API Running");
});

const PORT = process.env.PORT || 5000;

//====================================================
//start server on selected port
//====================================================
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

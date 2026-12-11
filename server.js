require("dotenv").config();
const express = require("express");
const connectDB = require("./config/db");
const app = express();

//middleware
app.use(express.json());

//mongo DB connection
connectDB();

app.get("/", (req, res) => {
  res.send("E-commerce Aggregation API Running");
});

const PORT = process.env.PORT || 5000;

//server start
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

const mongoose = require("mongoose");

//customer data format for database
const customerSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    city: {
      type: String,
      required: true,
    },
  },
  { timestamps: true },
);

//make Customer model from customer schema
const Customer = mongoose.model("Customer",customerSchema);

module.exports = Customer;

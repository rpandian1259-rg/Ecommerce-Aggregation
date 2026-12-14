const Customer = require("../models/Customer");

const listCustomers = async (req, res, next) => {
  try {
    const customers = await Customer.find().sort({ createdAt: -1 }).limit(200).lean();
    res.status(200).json({ success: true, data: customers });
  } catch (error) {
    next(error);
  }
};

const createCustomer = async (req, res, next) => {
  try {
    const customer = await Customer.create(req.body);
    res.status(201).json({
      success: true,
      message: "Customer created successfully",
      data: customer,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { listCustomers, createCustomer };

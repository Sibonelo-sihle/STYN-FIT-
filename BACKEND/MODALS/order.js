const mongoose = require("mongoose");

const OrderSchema = new mongoose.Schema({
  product: {
    type: String,
    required: true
  },
  size: {
    type: String,
    required: true
  },
  amount: {
    type: Number,
    required: true
  },
  customerEmail: {
    type: String
  },
  status: {
    type: String,
    default: "paid"
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Order", OrderSchema);

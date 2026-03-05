const express = require("express");
const router = express.Router();
const Order = require("../models/Order");
const sendOrderEmail = require("../email");

router.post("/notify", async (req, res) => {
  try {
    const order = new Order({
      product: req.body.item_name,
      size: req.body.custom_str1 || "N/A",
      amount: req.body.amount_gross,
      customerEmail: req.body.email_address
    });

    await order.save();
    await sendOrderEmail(order);

    res.status(200).send("OK");
  } catch (error) {
    console.error("PayFast ITN Error:", error);
    res.status(500).send("Error");
  }
});

module.exports = router;

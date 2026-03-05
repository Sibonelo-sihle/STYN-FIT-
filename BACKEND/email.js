const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

const sendOrderEmail = async (order) => {
  await transporter.sendMail({
    from: "STYN FIT <no-reply@stynfit.com>",
    to: process.env.EMAIL_USER,
    subject: "🧢 New STYN FIT Order",
    html: `
      <h2>New Order Received</h2>
      <p>Product: ${order.product}</p>
      <p>Size: ${order.size}</p>
      <p>Price: R${order.amount}</p>
      <p>Email: ${order.email}</p>
    `
  });
};

module.exports = sendOrderEmail;

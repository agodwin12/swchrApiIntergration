const express = require("express");
const router = express.Router();
const paymentController = require("../controllers/paymentController");

// Routes
router.post("/payments", paymentController.createPayment);
router.post("/webhook", paymentController.webhook);
router.get("/payments/:transaction_id/status", paymentController.getPaymentStatus);

module.exports = router;

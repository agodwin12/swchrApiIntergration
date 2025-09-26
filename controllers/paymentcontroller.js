const Transaction = require("../models/Transaction");
const { login, createPaymentLink, getPaymentStatus } = require("../services/swychryPay");

// ✅ Créer un paiement
exports.createPayment = async (req, res) => {
    try {
        const token = await login();

        const { country_code, name, email, mobile, amount, transaction_id, description } = req.body;

        const response = await createPaymentLink(token, {
            country_code,
            name,
            email,
            mobile,
            amount,
            transaction_id,
            description,
            pass_digital_charge: true,
        });

        // Sauvegarde en base
        await Transaction.create({
            transaction_id,
            amount,
            mobile,
            country_code,
            description,
            status: "PENDING",
        });

        res.json(response);
    } catch (err) {
        console.error(err.response?.data || err.message);
        res.status(500).json({ error: "Payment creation failed" });
    }
};

// ✅ Webhook (callback de SwychryPay)
exports.webhook = async (req, res) => {
    try {
        const { transaction_id, status } = req.body;

        const transaction = await Transaction.findOne({ where: { transaction_id } });
        if (transaction) {
            transaction.status = status;
            await transaction.save();
        }

        res.json({ success: true });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: "Webhook processing failed" });
    }
};

// ✅ Vérifier statut du paiement
exports.getPaymentStatus = async (req, res) => {
    try {
        const token = await login();
        const { transaction_id } = req.params;

        const response = await getPaymentStatus(token, transaction_id);
        res.json(response);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: "Failed to fetch status" });
    }
};

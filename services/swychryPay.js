const axios = require("axios");

const api = axios.create({
    baseURL: "https://api.accountpe.com/api/payin",
});

async function login() {
    const { data } = await api.post("/admin/auth", {
        email: process.env.ACCOUNTPE_EMAIL,
        password: process.env.ACCOUNTPE_PASSWORD,
    });
    return data.token;
}

async function createPaymentLink(token, payload) {
    const { data } = await api.post("/create_payment_links", payload, {
        headers: { Authorization: `Bearer ${token}` },
    });
    return data;
}

async function getPaymentStatus(token, transaction_id) {
    const { data } = await api.post(
        "/payment_link_status",
        { transaction_id },
        { headers: { Authorization: `Bearer ${token}` } }
    );
    return data;
}

module.exports = { login, createPaymentLink, getPaymentStatus };

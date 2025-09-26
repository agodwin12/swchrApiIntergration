require("dotenv").config();
const express = require("express");
const bodyParser = require("body-parser");
const sequelize = require("./config/database");
const paymentRoutes = require("./routes/paymentRoutes");

const app = express();
app.use(bodyParser.json());

// Routes API
app.use("/api", paymentRoutes);

// Démarrage
sequelize.sync().then(() => {
    app.listen(3010, () => console.log("🚀 Server running on port 3010"));
});

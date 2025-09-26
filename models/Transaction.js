const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Transaction = sequelize.define("Transaction", {
    transaction_id: { type: DataTypes.STRING, allowNull: false, unique: true },
    amount: { type: DataTypes.FLOAT, allowNull: false },
    status: { type: DataTypes.STRING, defaultValue: "PENDING" },
    mobile: { type: DataTypes.STRING },
    country_code: { type: DataTypes.STRING },
    description: { type: DataTypes.STRING },
});

module.exports = Transaction;

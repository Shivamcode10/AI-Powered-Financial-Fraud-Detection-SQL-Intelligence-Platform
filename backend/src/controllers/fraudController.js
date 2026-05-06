const db = require("../config/db");

exports.detectFraud = (req, res) => {

    const sql = `
        SELECT *
        FROM transactions
        WHERE amount > 50000
    `;

    db.query(sql, (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.status(200).json({
            suspicious_transactions: result
        });
    });
};
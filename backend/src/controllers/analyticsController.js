const db = require("../config/db");

exports.getAnalytics = (req, res) => {

    const sql = `
        SELECT
            transaction_type,
            COUNT(*) AS total_transactions,
            SUM(amount) AS total_amount
        FROM transactions
        GROUP BY transaction_type
    `;

    db.query(sql, (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.status(200).json(result);
    });
};
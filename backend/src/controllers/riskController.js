const db = require("../config/db");

exports.getRiskAnalysis = (req, res) => {

    const sql = `
        SELECT
            transaction_id,
            amount,

            CASE
                WHEN amount > 70000 THEN 'HIGH'
                WHEN amount > 30000 THEN 'MEDIUM'
                ELSE 'LOW'
            END AS risk_level

        FROM transactions
    `;

    db.query(sql, (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.status(200).json(result);
    });
};
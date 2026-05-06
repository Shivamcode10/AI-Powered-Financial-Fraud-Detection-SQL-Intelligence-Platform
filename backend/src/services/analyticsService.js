const db = require("../config/db");

const getTransactionAnalytics = () => {

    return new Promise((resolve, reject) => {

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
                reject(err);
            } else {
                resolve(result);
            }
        });
    });
};

module.exports = {
    getTransactionAnalytics
};
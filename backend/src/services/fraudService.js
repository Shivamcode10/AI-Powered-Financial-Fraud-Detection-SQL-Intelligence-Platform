const db = require("../config/db");

const detectFraudTransactions = () => {

    return new Promise((resolve, reject) => {

        const sql = `
            SELECT *
            FROM transactions
            WHERE amount > 50000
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
    detectFraudTransactions
};
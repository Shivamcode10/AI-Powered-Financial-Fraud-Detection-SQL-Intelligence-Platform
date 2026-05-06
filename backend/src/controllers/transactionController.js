const db = require("../config/db");

exports.getTransactions = (req, res) => {

    db.query("SELECT * FROM transactions", (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.status(200).json(result);
    });
};
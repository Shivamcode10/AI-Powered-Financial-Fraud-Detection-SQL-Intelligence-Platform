const db = require("../config/db");

exports.getAccounts = (req, res) => {

    db.query("SELECT * FROM accounts", (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.status(200).json(result);
    });
};
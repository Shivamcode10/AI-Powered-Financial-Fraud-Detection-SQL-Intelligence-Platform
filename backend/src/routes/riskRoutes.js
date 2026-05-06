const express = require("express");

const {
    getRiskAnalysis
} = require("../controllers/riskController");

const router = express.Router();

router.get("/", getRiskAnalysis);

module.exports = router;
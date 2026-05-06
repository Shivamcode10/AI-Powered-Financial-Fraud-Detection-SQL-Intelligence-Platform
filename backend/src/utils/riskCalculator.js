const calculateRiskScore = (amount) => {

    if (amount > 70000) {
        return 90;
    }

    if (amount > 30000) {
        return 60;
    }

    return 20;
};

module.exports = {
    calculateRiskScore
};
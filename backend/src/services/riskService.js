const calculateRisk = (amount) => {

    if (amount > 70000) {
        return "HIGH";
    }

    if (amount > 30000) {
        return "MEDIUM";
    }

    return "LOW";
};

module.exports = {
    calculateRisk
};
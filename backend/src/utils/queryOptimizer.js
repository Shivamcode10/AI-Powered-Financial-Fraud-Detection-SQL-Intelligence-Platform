const optimizedTransactionQuery = `
    SELECT
        transaction_id,
        amount,
        transaction_type
    FROM transactions
    ORDER BY amount DESC
`;

module.exports = {
    optimizedTransactionQuery
};
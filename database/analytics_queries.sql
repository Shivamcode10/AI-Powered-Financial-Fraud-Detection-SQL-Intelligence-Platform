-- Total Transactions

SELECT COUNT(*) AS total_transactions
FROM transactions;

-- Total Transaction Amount

SELECT SUM(amount) AS total_transaction_amount
FROM transactions;

-- High Risk Transactions

SELECT *
FROM transactions
WHERE amount > 50000;

-- Transaction Type Analytics

SELECT
    transaction_type,
    COUNT(*) AS total_transactions,
    SUM(amount) AS total_amount
FROM transactions
GROUP BY transaction_type;

-- Top Accounts By Balance

SELECT
    account_number,
    balance
FROM accounts
ORDER BY balance DESC
LIMIT 5;
SELECT
    transaction_id,
    amount,

    CASE
        WHEN amount > 70000 THEN 'HIGH'
        WHEN amount > 30000 THEN 'MEDIUM'
        ELSE 'LOW'
    END AS risk_level

FROM transactions;
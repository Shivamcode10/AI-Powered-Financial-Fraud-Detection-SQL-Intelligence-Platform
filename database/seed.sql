INSERT INTO customers (
    full_name,
    email
)
VALUES
('Shivam Lahane', 'shivam@gmail.com');

INSERT INTO accounts (
    customer_id,
    account_number,
    balance
)
VALUES
(1, 'ACC1001', 100000);

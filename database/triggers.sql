DELIMITER $$

CREATE TRIGGER fraud_detection_trigger
AFTER INSERT ON transactions
FOR EACH ROW
BEGIN

    IF NEW.amount > 50000 THEN

        INSERT INTO fraud_logs (
            transaction_id,
            fraud_reason
        )
        VALUES (
            NEW.transaction_id,
            'High Value Suspicious Transaction'
        );

    END IF;

END $$

DELIMITER ;

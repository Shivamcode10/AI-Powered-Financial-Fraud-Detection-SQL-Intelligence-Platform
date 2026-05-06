DELIMITER $$

CREATE PROCEDURE GetHighValueTransactions()
BEGIN

    SELECT *
    FROM transactions
    WHERE amount > 50000;

END $$

DELIMITER ;

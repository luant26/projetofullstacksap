CREATE TABLE OITM (
    id SERIAL PRIMARY KEY,
    itemcode VARCHAR(20) UNIQUE NOT NULL,
    itemname VARCHAR(100) NOT NULL,
    quantity INT NOT NULL
);

INSERT INTO OITM (ItemCode, ItemName, Quantity) VALUES
('A100', 'Produto A', 150),
('B200', 'Produto B', 80);

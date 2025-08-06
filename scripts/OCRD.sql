CREATE TABLE OCRD (
    id SERIAL PRIMARY KEY,
    CardCode VARCHAR(15) UNIQUE NOT NULL,
    CardName VARCHAR(100) NOT NULL,
    CardType CHAR(1) NOT NULL -- 'C' Cliente, 'F' Fornecedor
);

INSERT INTO OCRD (CardCode, CardName, CardType) VALUES
('C1000', 'Cliente Alpha', 'C'),
('F2000', 'Fornecedor Beta', 'F');

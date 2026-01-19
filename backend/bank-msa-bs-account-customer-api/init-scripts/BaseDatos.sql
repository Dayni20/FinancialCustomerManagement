
DROP TABLE IF EXISTS movements CASCADE;
DROP TABLE IF EXISTS accounts CASCADE;
DROP TABLE IF EXISTS customers CASCADE;
DROP TABLE IF EXISTS persons CASCADE;

CREATE TABLE persons (
    person_id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name VARCHAR(70) NOT NULL,
    gender VARCHAR(9),
    age INT,
    identification VARCHAR(10) UNIQUE,
    address VARCHAR(60),
    phone VARCHAR(20) NOT NULL
);

CREATE TABLE customers (
    customer_id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    person_id INT NOT NULL UNIQUE,
    password VARCHAR(100) NOT NULL,
    status BOOLEAN NOT NULL,
    FOREIGN KEY (person_id) REFERENCES persons(person_id) ON DELETE CASCADE
);

CREATE TABLE accounts (
    account_id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    customer_id INT NOT NULL,
    account_number VARCHAR(20) NOT NULL UNIQUE,
    account_type VARCHAR(50) NOT NULL CHECK (account_type IN ('SAVINGS', 'CHECKING')),
    initial_amount DECIMAL(19, 4) NOT NULL,
    status BOOLEAN NOT NULL,
    FOREIGN KEY (customer_id) REFERENCES customers(customer_id) ON DELETE CASCADE
);

CREATE TABLE movements (
    movement_id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    account_id INT NOT NULL,
    date TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    transaction_type VARCHAR(10) NOT NULL CHECK (transaction_type IN ('CREDIT', 'DEBIT')),
    amount DECIMAL(19, 4) NOT NULL,
    final_amount DECIMAL(19, 4) NOT NULL,
    FOREIGN KEY (account_id) REFERENCES accounts(account_id) ON DELETE CASCADE
);

INSERT INTO persons (name, gender, age, identification, address, phone) VALUES
    ('Jose Lema', 'M', 30, '1234567890', 'Otavalo sn y principal', '098254785'),
    ('Marianela Montalvo', 'F', 28, '0987654321', 'Amazonas y NNUU', '097548965'),
    ('Juan Osorio', 'M', 35, '1122334455', '13 junio y Equinoccial', '098874587');

INSERT INTO customers (person_id, password, status) VALUES
    (1, '1234', TRUE),
    (2, '5678', TRUE),
    (3, '1245', TRUE);

INSERT INTO accounts (customer_id, account_number, account_type, initial_amount, status) VALUES
    (1, '478758', 'SAVINGS', 2000, TRUE),
    (2, '225487', 'CHECKING', 100, TRUE),
    (3, '495878', 'SAVINGS', 0, TRUE),
    (2, '496825', 'SAVINGS', 540, TRUE),
    (1, '585545', 'CHECKING', 1000, TRUE);

INSERT INTO movements (account_id, date, transaction_type, amount, final_amount) VALUES
    (1, CURRENT_TIMESTAMP, 'DEBIT', 575, 1425),
    (2, CURRENT_TIMESTAMP, 'CREDIT', 600, 700),
    (3, CURRENT_TIMESTAMP, 'CREDIT', 150, 150),
    (4, CURRENT_TIMESTAMP, 'DEBIT', 540, 0);

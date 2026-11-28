CREATE DATABASE santosFC;
USE santosFC;

CREATE TABLE usuario (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nome VARCHAR(45) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    senha VARCHAR(45) NOT NULL,
    torcida VARCHAR(30) NOT NULL,
    CHECK (torcida IN ('Torcida Jovem', 'Sangue Jovem', 'Força Jovem'))
);

-- Usuários de teste (pode entrar com eles no login)
INSERT INTO usuario (nome, email, senha, torcida) VALUES
('Christian', 'teste1@gmail.com', 'Santos@123', 'Torcida Jovem'),
('Maria', 'teste2@gmail.com', 'Santos@123', 'Sangue Jovem'),
('Joao', 'teste3@gmail.com', 'Santos@123', 'Força Jovem');

SELECT * FROM usuario;
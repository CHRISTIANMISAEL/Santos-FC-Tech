CREATE DATABASE santosFC;
USE santosFC;

-- 1) USUARIO
CREATE TABLE usuario (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nome VARCHAR(45) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    senha VARCHAR(45) NOT NULL
);

-- 2) TIPO_TORCIDA (guarda a torcida escolhida por cada usuário)
CREATE TABLE tipo_torcida (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nome VARCHAR(30) NOT NULL,
    fkUsuario INT NOT NULL UNIQUE,
    FOREIGN KEY (fkUsuario) REFERENCES usuario(id),
    CHECK (nome IN ('Torcida Jovem', 'Sangue Jovem', 'Força Jovem', 'Camisa 10'))
);

-- 3) FRASE
CREATE TABLE frase (
    id INT PRIMARY KEY AUTO_INCREMENT,
    texto VARCHAR(120) NOT NULL,
    dtPublicacao DATETIME DEFAULT CURRENT_TIMESTAMP,
    fkUsuario INT NOT NULL,
    FOREIGN KEY (fkUsuario) REFERENCES usuario(id)
);

-- Usuários de teste
INSERT INTO usuario (nome, email, senha) VALUES
('Christian', 'teste1@gmail.com', 'Santos@123'),
('Maria', 'teste2@gmail.com', 'Santos@123'),
('Joao', 'teste3@gmail.com', 'Santos@123');

INSERT INTO tipo_torcida (nome, fkUsuario) VALUES
('Torcida Jovem', 1),
('Sangue Jovem', 2),
('Força Jovem', 3);

INSERT INTO frase (texto, fkUsuario) VALUES
('O Santos é a minha família.', 1),
('Nascer, viver e no Santos morrer.', 2);

-- Conferir o mural
SELECT u.nome, t.nome AS torcida, f.texto, f.dtPublicacao
FROM frase f
JOIN usuario u ON f.fkUsuario = u.id
JOIN tipo_torcida t ON t.fkUsuario = u.id
ORDER BY f.dtPublicacao DESC;
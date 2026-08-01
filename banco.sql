CREATE DATABASE edudata;

USE edudata;

CREATE TABLE alunos(
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100),
    curso VARCHAR(100)
);

INSERT INTO alunos (nome, curso) VALUES
('Ana', 'Ciencias de Dados'),
('Carlos', 'Desenvolvimento Web'),
('Maria','Banco de Dados');
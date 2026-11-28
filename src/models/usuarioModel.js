var database = require("../database/config")

// Procura o torcedor e traz o nome da torcida (juntando as 2 tabelas)
// Os "?" são preenchidos pela lista [email, senha], na mesma ordem
function autenticar(email, senha) {
    var instrucaoSql = `
        SELECT u.id, u.nome, u.email, t.nome AS torcida
        FROM usuario u
        JOIN tipo_torcida t ON t.fkUsuario = u.id
        WHERE u.email = ? AND u.senha = ?;
    `;
    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql, [email, senha]);
}

// Cadastra o usuário e depois a torcida dele (2 inserts)
function cadastrar(nome, email, senha, torcida) {
    var sqlUsuario = `
        INSERT INTO usuario (nome, email, senha) VALUES (?, ?, ?);
    `;
    console.log("Executando a instrução SQL: \n" + sqlUsuario);

    return database.executar(sqlUsuario, [nome, email, senha]).then(function (resultado) {
        var idNovo = resultado.insertId;

        var sqlTorcida = `
            INSERT INTO tipo_torcida (fkUsuario, nome) VALUES (?, ?);
        `;
        console.log("Executando a instrução SQL: \n" + sqlTorcida);

        return database.executar(sqlTorcida, [idNovo, torcida]).catch(function (erro) {
            // se a torcida falhar, apaga o usuário para não ficar sem torcida
            return database.executar(`DELETE FROM usuario WHERE id = ?;`, [idNovo]).then(function () {
                throw erro;
            });
        });
    });
}

// Conta quantos torcedores existem em cada torcida (gráfico)
function contarPorTorcida() {
    var instrucaoSql = `
        SELECT nome AS torcida, COUNT(*) AS total
        FROM tipo_torcida
        GROUP BY nome;
    `;
    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql);
}

// Guarda uma frase na tabela frase
function publicarFrase(texto, idUsuario) {
    var instrucaoSql = `
        INSERT INTO frase (texto, fkUsuario) VALUES (?, ?);
    `;
    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql, [texto, idUsuario]);
}

// Busca as 10 frases mais recentes, com o nome e a torcida de quem escreveu
function listarFrases() {
    var instrucaoSql = `
        SELECT f.texto, u.nome, t.nome AS torcida
        FROM frase f
        JOIN usuario u ON f.fkUsuario = u.id
        JOIN tipo_torcida t ON t.fkUsuario = u.id
        ORDER BY f.id DESC
        LIMIT 10;
    `;
    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql);
}

module.exports = {
    autenticar,
    cadastrar,
    contarPorTorcida,
    publicarFrase,
    listarFrases
};
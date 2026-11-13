var database = require("../database/config")

// Procura no banco um torcedor com esse e-mail e senha
function autenticar(email, senha) {
    var instrucaoSql = `
        SELECT id, nome, email, torcida FROM usuario WHERE email = '${email}' AND senha = '${senha}';
    `;
    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql);
}

// Guarda um novo torcedor (agora com a torcida escolhida)
function cadastrar(nome, email, senha, torcida) {
    var instrucaoSql = `
        INSERT INTO usuario (nome, email, senha, torcida) VALUES ('${nome}', '${email}', '${senha}', '${torcida}');
    `;
    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql);
}

// Conta quantos torcedores existem em cada torcida
function contarPorTorcida() {
    var instrucaoSql = `
        SELECT torcida, COUNT(*) AS total FROM usuario GROUP BY torcida;
    `;
    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql);
}

module.exports = {
    autenticar,
    cadastrar,
    contarPorTorcida
};
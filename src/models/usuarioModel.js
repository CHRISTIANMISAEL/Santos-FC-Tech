var database = require("../database/config")

// Procura o torcedor e traz o nome da torcida (juntando as 2 tabelas)
function autenticar(email, senha) {
    var instrucaoSql = `
        SELECT u.id, u.nome, u.email, t.tipo_torcida AS torcida
        FROM usuario u
        JOIN torcida t ON t.fk_usuario = u.id
        WHERE u.email = '${email}' AND u.senha = '${senha}';
    `;
    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql);
}

// Cadastra o usuário e depois a torcida dele (2 inserts)
function cadastrar(nome, email, senha, torcida) {
    var sqlUsuario = `
        INSERT INTO usuario (nome, email, senha) VALUES ('${nome}', '${email}', '${senha}');
    `;
    console.log("Executando a instrução SQL: \n" + sqlUsuario);

    return database.executar(sqlUsuario).then(function (resultado) {
        var idNovo = resultado.insertId;

        var sqlTorcida = `
            INSERT INTO torcida (fk_usuario, tipo_torcida) VALUES (${idNovo}, '${torcida}');
        `;
        console.log("Executando a instrução SQL: \n" + sqlTorcida);

        return database.executar(sqlTorcida).catch(function (erro) {
            // se a torcida falhar, apaga o usuário para não ficar sem torcida
            return database.executar(`DELETE FROM usuario WHERE id = ${idNovo};`).then(function () {
                throw erro;
            });
        });
    });
}

// Conta quantos torcedores existem em cada torcida
function contarPorTorcida() {
    var instrucaoSql = `
        SELECT tipo_torcida AS torcida, COUNT(*) AS total
        FROM torcida
        GROUP BY tipo_torcida;
    `;
    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql);
}

module.exports = {
    autenticar,
    cadastrar,
    contarPorTorcida
};
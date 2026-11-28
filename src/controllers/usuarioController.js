var usuarioModel = require("../models/usuarioModel");

// LOGIN: confere e-mail e senha e devolve os dados do torcedor
function autenticar(req, res) {
    var email = req.body.emailServer;
    var senha = req.body.senhaServer;

    if (email == undefined) {
        res.status(400).send("Seu email está undefined!");
    } else if (senha == undefined) {
        res.status(400).send("Sua senha está indefinida!");
    } else {
        usuarioModel.autenticar(email, senha)
            .then(function (resultado) {
                if (resultado.length == 1) {
                    res.json({
                        id: resultado[0].id,
                        nome: resultado[0].nome,
                        email: resultado[0].email,
                        torcida: resultado[0].torcida
                    });
                } else {
                    res.status(403).send("Email e/ou senha inválido(s)");
                }
            })
            .catch(function (erro) {
                console.log(erro);
                res.status(500).json(erro.sqlMessage);
            });
    }
}

// CADASTRO: recebe os dados do cadastro.html e manda salvar
function cadastrar(req, res) {
    var nome = req.body.nomeServer;
    var email = req.body.emailServer;
    var senha = req.body.senhaServer;
    var torcida = req.body.torcidaServer;

    if (nome == undefined) {
        res.status(400).send("Seu nome está undefined!");
    } else if (email == undefined) {
        res.status(400).send("Seu email está undefined!");
    } else if (senha == undefined) {
        res.status(400).send("Sua senha está undefined!");
    } else if (torcida == undefined) {
        res.status(400).send("Sua torcida está undefined!");
    } else {
        usuarioModel.cadastrar(nome, email, senha, torcida)
            .then(function (resultado) {
                res.json(resultado);
            })
            .catch(function (erro) {
                console.log(erro);
                console.log("Erro ao cadastrar: ", erro.sqlMessage);
                res.status(500).json(erro.sqlMessage);
            });
    }
}

// DASHBOARD: devolve a quantidade de torcedores de cada torcida
function torcidas(req, res) {
    usuarioModel.contarPorTorcida()
        .then(function (resultado) {
            res.json(resultado);
        })
        .catch(function (erro) {
            console.log(erro);
            res.status(500).json(erro.sqlMessage);
        });
}

// NOVO - MURAL: recebe a frase do dashboard.html e manda salvar
function publicarFrase(req, res) {
    var texto = req.body.textoServer;
    var idUsuario = req.body.idUsuarioServer;

    if (texto == undefined) {
        res.status(400).send("Sua frase está undefined!");
    } else if (idUsuario == undefined) {
        res.status(400).send("Seu id está undefined!");
    } else {
        texto = texto.trim();

        // regras da frase: de 3 a 120 caracteres
        if (texto.length < 3 || texto.length > 120) {
            res.status(400).send("A frase precisa ter de 3 a 120 caracteres!");
        } else {
            usuarioModel.publicarFrase(texto, idUsuario)
                .then(function (resultado) {
                    res.json(resultado);
                })
                .catch(function (erro) {
                    console.log(erro);
                    console.log("Erro ao publicar a frase: ", erro.sqlMessage);
                    res.status(500).json(erro.sqlMessage);
                });
        }
    }
}

// NOVO - MURAL: devolve as frases mais recentes
function listarFrases(req, res) {
    usuarioModel.listarFrases()
        .then(function (resultado) {
            res.json(resultado);
        })
        .catch(function (erro) {
            console.log(erro);
            res.status(500).json(erro.sqlMessage);
        });
}

module.exports = {
    autenticar,
    cadastrar,
    torcidas,
    publicarFrase,
    listarFrases
}
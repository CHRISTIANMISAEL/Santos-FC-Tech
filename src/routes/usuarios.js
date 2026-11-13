var express = require("express");
var router = express.Router();

var usuarioController = require("../controllers/usuarioController");

// POST /usuarios/cadastrar  -> salva um novo torcedor
router.post("/cadastrar", function (req, res) {
    usuarioController.cadastrar(req, res);
});

// POST /usuarios/autenticar -> faz o login
router.post("/autenticar", function (req, res) {
    usuarioController.autenticar(req, res);
});

// GET /usuarios/torcidas -> quantos torcedores existem em cada torcida (usado na dashboard)
router.get("/torcidas", function (req, res) {
    usuarioController.torcidas(req, res);
});

module.exports = router;
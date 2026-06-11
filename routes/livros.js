var express = require('express');
var router = express.Router();

const livroDao = require("../modelo/livro-dao");

router.get('/', async function (req, res) {
    try {
        return res.send(await livroDao.obterLivros());
    } catch (error) {
        console.error(error);
        return res.status(500).send(
            { message: "Erro ao recuperar os livros." }
        );
    }
});

router.post('/', async function (req, res) {
    const { titulo, codEditora, resumo, autores } = req.body;
    const livroBody = { titulo, codEditora, resumo, autores };
    try {
        await livroDao.incluir(livroBody);
        return res.send({ message: "Livro cadastrado com sucesso." });
    } catch (error) {
        console.error(error);
        return res.status(500).send(
            { message: "Erro ao cadastrar o livro." }
        );
    }
});

router.delete('/:codigo', async function (req, res) {
    const codigo = req.params.codigo;
    try {
        if (await livroDao.excluir(codigo))
            res.send({ message: "Livro excluído com sucesso." });
        else
            res.send({ message: `Não é possível excluir o livro ${codigo}.` });
    } catch (error) {
        console.error(error);
        return res.status(500).send(
            { message: `Não é possível excluir o livro ${codigo}.` }
        );
    }
});

module.exports = router;

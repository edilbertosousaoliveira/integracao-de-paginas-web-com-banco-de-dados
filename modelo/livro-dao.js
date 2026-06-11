const Livro = require("./livro-schema");

exports.obterLivros = async () => await Livro.find();

exports.incluir = async (livro) => {
    livro._id = null;
    await Livro.create(livro);
}

exports.excluir = async (id) => {
    const resultado = await Livro.deleteOne({ _id: id });    
    return (resultado.deletedCount > 0);
};
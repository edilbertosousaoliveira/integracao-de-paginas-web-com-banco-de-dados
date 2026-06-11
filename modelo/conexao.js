const banco = require("mongoose");

const options = {"useUnifiedTopology": true, "useNewUrlParser": true}

banco
  .connect("mongodb://127.0.0.1:27017/livraria")
  .then(() => {
    console.log("Conectado ao MongoDB!");
  })
  .catch((err) => console.log(err));

banco.Promise = global.Promise;
module.exports = banco;
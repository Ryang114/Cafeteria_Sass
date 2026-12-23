const express = require('express');
const app = express();
const port = 3000;

app.get("./exibir_cadastro", function (request, response) {
    request.send("Agora esta tudo certo???");
})

app.listen(port, function () {
    console.log("O sevidor esta rodando com sucesso");
});
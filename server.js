//Server.js - Arquivo responsável por realizar todas as funções da aplicação
//Importando o Express para o nosso projeto Framework - necessário instalar o express - npm install express
const express = require('express');
//Biblioteca utilizada para fazer requisições HTTTP - buscar dados de uma API - npm install axios
const axios = require('axios');
//Importando o módulo nativo do Node que ajuda a manipular caminhos de arquivos e diretorios
const path = require('path'); // Módulo nativo para lidar com caminhos de arquivos

// Criando servidor utilizando Express
const app = express();
//Utilizando a porta 3000 para o servidor.
const PORT = 3000;

// Configura o Express para servir arquivos estáticos da pasta 'public'
// Isso é um middleware! Ele permite que o navegador acesse arquivos como CSS e JS.
//Quando alguém acessar o servidor, ele irá encontrar os arquivos da pasta public - HTML, CSS e JS
app.use(express.static(path.join(__dirname, 'public')));

// Criando a rota /pokemons quando o servidor receber uma requisição do tipo GET para a rota pokemons
// o código será executado
// a palavra async significa que essa função pode esperar respostas de uma API por exemplo.
//E uma função assincrona é uma função que vai ser executada sem bloquear o restante da aplicação
app.get('/pokemons', async (req, res) => {
    try {
        // Realizando uma requisição para a pokeapi para retornar os primeiros 151 pokémons
        //await faz com que o código pause até obter a resposta, o retorno das informações
        const response = await axios.get('https://pokeapi.co/api/v2/pokemon?limit=1000');
        //Armazenando todas as informações retornadas 
        const pokemons = response.data.results;

        //pegando o resultado e levando para o navegador em formato Json.
        res.json(pokemons);
    } catch (error) {
        //caso algo dê errado, apresentar a seguinte mensagem.
        res.status(500).json({ error: 'Erro ao buscar dados da PokeAPI' });
    }
});
// indiando em qual porta o servidor está rodando.
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
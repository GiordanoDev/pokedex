// Este arquivo Javascript é o arquivo responsável por fazer a interação com o servidor e manipular o HTML

// função assincrona, responsável por buscar as informações do servidor
async function fetchPokemons() {
    //Selecionando o elemento div que está no HTML
    const container = document.getElementById('pokemon-container');
    //Abrindo um Try catch
    try {
        //realizando uma requisição para a rota /pokemons que está no meu servidor
        //o comando fetch é um comando / api nativa do navegador web para fazer requisição de rede
        const response = await fetch('/pokemons');
        //Pegando a resposta do servidor e transformando em Json.
        const pokemons = await response.json();

        // Laço de repetição para pegar cada pokemon na lista retornada do servidor
        //para cada pokemon recebido, criar um card novo.
        pokemons.forEach(pokemon => {
            // Criando um elemento div com a classe pokemon-card
            const card = document.createElement('div');
            card.className = 'pokemon-card';
            
            //A url da POKEAPI possui um id, o seguinte comando irá pegar a url
            //separar em várias strings, e pegar o ultimo elemento, e escolher o elemento 0 ou seja o id
            const pokemonId = pokemon.url.split('/').slice(-2)[0];
            //pegando a imagem do pokemon através da url abaixo passando o ID do pokémon
            const imageUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemonId}.png`;

            // Inserindo no HTML a tag imagem, inserindo a imagem do pokémon e o nome.
            card.innerHTML = `
                <img src="${imageUrl}" alt="${pokemon.name}">
                <h3>${pokemon.name}</h3>
            `;
            
            // Adicionando o card no HTML dentro do container principal.
            container.appendChild(card);
        });

    } catch (error) {
        console.error('Erro ao buscar Pokémon:', error);
        container.innerHTML = '<p>Não foi possível carregar os Pokémon. Tente novamente mais tarde.</p>';
    }
}

// Chamar a função para buscar os Pokémon quando a página carregar
fetchPokemons();
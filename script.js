let allPokemon = [];

async function loadPokemonList() {
    let response = await fetch("https://pokeapi.co/api/v2/pokemon");
    let pokemon = await response.json();

    for (let i = 0; i < pokemon.results.length; i++) {
        let pokemonUrl = pokemon.results[i].url;
        let details = await getPokemonDetails(pokemonUrl);
        allPokemon.push(details);
    }

    renderPokemon(); 
}

async function getPokemonDetails(url) {
    let response = await fetch(url);
    let details = await response.json();
    return details;
}

function renderPokemon() {
    for (let i = 0; i < allPokemon.length; i++) { 
        const element = allPokemon[i];
        console.log(element.name);
        console.log(element.sprites.front_default);  
    }
}

loadPokemonList();
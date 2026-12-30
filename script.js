let allPokemon = [];

async function loadPokemonList() {
    let response = await fetch("https://pokeapi.co/api/v2/pokemon");
    let pokemon = await response.json();

    for (let i = 0; i < pokemon.results.length; i++) {
        let pokemonUrl = pokemon.results[i].url;
        let details = await getPokemonDetails(pokemonUrl);
        allPokemon.push(details);
    }
    console.log("Ale Pokemone:", allPokemon);
}

async function getPokemonDetails(url) {
    let response = await fetch(url);
    let details = await response.json();
    return details;
}

loadPokemonList();

let limit = 20;
let offset = 0;

async function loadPokemonList() {
    document.getElementById("load-more").disabled = true;
    let response = await fetch(
        `https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${offset}`);
    let pokemon = await response.json();
    for (let i = 0; i < pokemon.results.length; i++) {
        let pokemonUrl = pokemon.results[i].url;
        let details = await getPokemonDetails(pokemonUrl);
        allPokemon.push(details);
    }
    offset += limit;
    renderPokemon();
    document.getElementById("load-more").disabled = false;
}
async function getPokemonDetails(url) {
    let response = await fetch(url);
    let details = await response.json();
    return details;
}
loadPokemonList();
let limit = 20;
let offset = 0;

async function loadPokemonList() {
    let newPokemon = [];
    try {
        document.getElementById("load-more").disabled = true;
        document.getElementById("loading").hidden = false;
        let response = await fetch(
            `https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${offset}`);
        if (!response.ok) {
            throw new Error("Data could not be loaded!");
        }
        let pokemon = await response.json();
        for (let i = 0; i < pokemon.results.length; i++) {
            let pokemonUrl = pokemon.results[i].url;
            let details = await getPokemonDetails(pokemonUrl);
            newPokemon.push(details);
        }
        allPokemon.push(...newPokemon);
        offset += limit;
        renderPokemon();
    } catch (error) {
        console.log(error.message);
    } finally {
        document.getElementById("load-more").disabled = false;
        document.getElementById("loading").hidden = true;
    }
}

async function getPokemonDetails(url) {
    let response = await fetch(url);
    if (!response.ok) {
        throw new Error("Data could not be loaded!");
    }
    let details = await response.json();
    return details;
}
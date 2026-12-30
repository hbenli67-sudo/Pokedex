function getPokemonTemplate(pokemon) {
    let pokemonPic = pokemon.sprites.front_default;
    return `
        <li> 
            <button aria-label="Show details for ${pokemon.name}" class="pokemon-card" data-id="card">
            <span class="pokemon_name">${pokemon.name}</span>
            <span>#${pokemon.id}</span>
            <img data-id="card-image" src="${pokemonPic}" alt="${pokemon.name}">
            <span>${pokemon.types[0].type.name}</span>
            </button>
        </li>
    `;
}

function renderPokemon() {
    let content = document.getElementById("pokemon-list");
    content.innerHTML = "";
    let typesHtml = "";
    for (let i = 0; i < allPokemon.length; i++) {
        const element = allPokemon[i];

        getPokemonTypes(element);

        content.innerHTML += getPokemonTemplate(element);
    }
}

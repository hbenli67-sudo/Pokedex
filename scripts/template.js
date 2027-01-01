function getPokemonTemplate(pokemon) {
    let pokemonPic = pokemon.sprites.front_default;

    return `
        <li> 
            <button onclick="openPokemonDialog(${pokemon.id})" aria-label="Show details for ${pokemon.name}" 
            class="pokemon-card ${pokemon.types[0].type.name}" data-id="card">
            <span class="pokemon_id">#${pokemon.id}</span>
            <span class="pokemon_name">${pokemon.name}</span>
            <span class="img_typ"> <span class="pokemon-types">${getPokemonTypes(pokemon)}</span>
    <img data-id="card-image" data-pokemon-number="${pokemon.id}" src="${pokemonPic}" alt="${pokemon.name}"></span>
            </button>
        </li>
    `;
}

function renderPokemon() {
    let content = document.getElementById("pokemon-list");
    content.innerHTML = "";

    for (let i = 0; i < allPokemon.length; i++) {
        const element = allPokemon[i];

        getPokemonTypes(element);
        content.innerHTML += getPokemonTemplate(element);
    }
}

function getPokemonTypes(pokemon) {
    let typesHtml = "";

    for (let i = 0; i < pokemon.types.length; i++) {
        const element = pokemon.types[i];

        typesHtml += `<span>${element.type.name}</span>`;
    }
    return typesHtml;
}

function getPokemonStats(pokemon) {
    let typesStatsHtml = "";

    for (let id = 0; id < pokemon.stats.length; id++) {
        const element = pokemon.stats[id];

        typesStatsHtml += `<span>${element.stat.name}: ${element.base_stat}</span>`;
        console.log(element);
    }
    return typesStatsHtml;
}
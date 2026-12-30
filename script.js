let allPokemon = [];

function renderPokemon() {
    let content = document.getElementById("pokemon-list");
    content.innerHTML = "";
    for (let i = 0; i < allPokemon.length; i++) {
        const element = allPokemon[i];
        content.innerHTML += getPokemonTemplate(element);
    }
}


let allPokemon = [];

function renderPokemon() {
    let content = document.getElementById("pokemon-list");
    content.innerHTML = "";
    for (let i = 0; i < allPokemon.length; i++) {
        const element = allPokemon[i];
        content.innerHTML += getPokemonTemplate(element);
    }
}

function openPokemonDialog(pokemonId) {
    console.log(pokemonId);
    document.getElementById("pokemon-dialog").showModal();
    for (let i = 0; i < allPokemon.length; i++) {
        const element = allPokemon[i];
   
    if (allPokemon[i].id === pokemonId) {
        document.getElementById("dialog-pokemon-name").innerHTML = element.name;
        document.getElementById("dialog-pokemon-image").src = element.sprites.front_default;
        document.getElementById("dialog-pokemon-image").alt = element.name;
     }    
    }
}

function closePokemonDialog() {
    document.getElementById("pokemon-dialog").close();
}

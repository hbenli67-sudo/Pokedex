let allPokemon = [];

function renderPokemon() {
    let content = document.getElementById("pokemon-list");
    content.innerHTML = "";
    for (let i = 0; i < allPokemon.length; i++) {
        const element = allPokemon[i];
        content.innerHTML += getPokemonTemplate(element);
    }
}

let currentPokemonIndex = 0;

function openPokemonDialog(pokemonId) {
    for (let i = 0; i < allPokemon.length; i++) {
        if (allPokemon[i].id === pokemonId) {
            currentPokemonIndex = i;
            showPokemon();
            document.getElementById("pokemon-dialog").showModal();
            document.documentElement.classList.add("no_scroll");
            break;
        }
    }

}

function closePokemonDialog() {
    document.getElementById("pokemon-dialog").close();
}

function showPokemon() {
    let pokemon = allPokemon[currentPokemonIndex];
    let dialogContent = document.querySelector('[data-id="overlay-pokemon-name"]');

    dialogContent.className = `dialog-content ${pokemon.types[0].type.name}`;
    document.getElementById("dialog-pokemon-number").innerHTML = `#${pokemon.id}`;
    document.getElementById("dialog-pokemon-name").innerHTML = pokemon.name;
    document.getElementById("dialog-pokemon-image").src = pokemon.sprites.front_default;
    document.getElementById("dialog-pokemon-image").alt = pokemon.name;
    document.querySelector('[data-id="dialog-pokemon-stats"]').innerHTML = getPokemonStats(pokemon);
    document.getElementById("dialog-pokemon-image").src = pokemon.sprites.other["official-artwork"].front_default;

    updatePokemonButtons();
}

function nextPokemon() {
    if (currentPokemonIndex < allPokemon.length - 1) {
        currentPokemonIndex++;
        showPokemon();
    }
}

function previousPokemon() {
    if (currentPokemonIndex > 0) {
        currentPokemonIndex--;
        showPokemon();
    }
}

function updatePokemonButtons() {
    const previousButton = document.querySelector('[data-id="prev-button"]');
    const nextButton = document.querySelector('[data-id="next-button"]');

    previousButton.disabled = currentPokemonIndex === 0;
    nextButton.disabled = currentPokemonIndex === allPokemon.length - 1;
}

function handleDialogClick(event) {
    let dialog = document.getElementById("pokemon-dialog");

    if (event.target === dialog) {
        closePokemonDialog();
    }
}

function unlockPageScroll() {
    document.documentElement.classList.remove("no_scroll");
}
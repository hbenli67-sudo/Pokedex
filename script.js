async function init() {
    let response = await fetch("https://pokeapi.co/api/v2/pokemon/1");
    let pokemon = await response.json();
    console.log(pokemon);
}

init();
let allPokemon = [];

function renderPokemon() {
    for (let i = 0; i < allPokemon.length; i++) { 
        const element = allPokemon[i];
        console.log(element.name);
        console.log(element.sprites.front_default);  
    }
}


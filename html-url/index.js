const API_URL = "https://pokeapi.co/api/v2/pokemon";
const img = document.querySelector(".random-image");

function getRandomId() {
    return Math.floor(Math.random() * 151) + 1;
}

async function loadRandomPokemon() {
    try {
        const response = await fetch(`${API_URL}/${getRandomId()}`);
        const pokemon = await response.json();
        img.src = pokemon.sprites.other["official-artwork"].front_default;
    } catch (error) {
        console.error("Error cargando el Pokémon:", error);
    }
}

loadRandomPokemon();

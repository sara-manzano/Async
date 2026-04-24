const API_URL = "https://thronesapi.com/api/v2/Characters";
const select = document.querySelector("#character-list");
const image = document.querySelector(".character-image");

function fillSelect(characters) {
    characters.forEach(({ firstName, lastName }) => {
        const option = document.createElement("option");
        option.value = `${firstName} ${lastName}`;
        option.textContent = `${firstName} ${lastName}`;
        select.appendChild(option);
    });
}

function onCharacterChange(characters) {
    const selected = select.value;
    const character = characters.find(({ firstName, lastName }) =>
        selected === `${firstName} ${lastName}`
    );
    if (character) image.src = character.imageUrl;
}

async function init() {
    const response = await fetch(API_URL);
    const characters = await response.json();

    fillSelect(characters);
    select.addEventListener("change", () => onCharacterChange(characters));
}

init();

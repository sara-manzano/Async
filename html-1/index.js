const URL = "https://thronesapi.com/api/v2/Characters";

async function getCharacters() {
    const response = await fetch(URL);
    const characters = await response.json();

    const select = document.querySelector("#character-list");
    for (const character of characters) {
        select.innerHTML += `<option value="${character.firstName} ${character.lastName}">${character.firstName} ${character.lastName}</option>`;
    }

    select.addEventListener("change", (e) => {
        const image = document.querySelector(".character-image");
        image.src = characters.find(
            (character) =>
                e.target.value.includes(character.firstName) &&
                e.target.value.includes(character.lastName)
        ).imageUrl;
    });
}

getCharacters();

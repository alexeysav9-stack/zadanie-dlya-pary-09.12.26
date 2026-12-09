const characters = [
    {
        name: "Harry Potter",
        actor: "Daniel Radcliffe",
        gender: "male",
        house: "Gryffindor",
        wandCore: "phoenix feather",
        alive: "yes",
        image: "images/Harry.jpg",
    },
    {
        name: "Hermione Granger",
        actor: "Emma Watson",
        gender: "female",
        house: "Gryffindor",
        wandCore: "dragon heartstring",
        alive: "yes",
        image: "images/Hermione.jpg",
    },
    {
        name: "Draco Malfoy",
        actor: "Tom Felton",
        gender: "male",
        house: "Slytherin",
        wandCore: "unicorn tail-hair",
        alive: "yes",
        image: "images/Draco.jpg",
    },
];

const main = document.querySelector("main");
const nameInput = document.querySelector("input");
const houseInput = document.querySelector("select");

function show(list) {
    if (list.length === 0) {
        main.innerHTML = "<p class='empty'>No characters found</p>";
        return;
    }

    main.innerHTML = list
        .map(
            (c) => `
            <div class="card">
                <img src="${c.image}" alt="${c.name}">
                <div class="info">
                    <h2>${c.name}</h2>
                    <p>Actor: ${c.actor}</p>
                    <p>Gender: ${c.gender}</p>
                    <p>House: ${c.house}</p>
                    <p>Wand core: ${c.wandCore}</p>
                    <p>Alive: ${c.alive}</p>
                </div>
            </div>`
        )
        .join("");
}

function search() {
    const name = nameInput.value.toLowerCase();
    const house = houseInput.value.toLowerCase();

    const result = characters.filter(
        (c) =>
            c.name.toLowerCase().includes(name) &&
            c.house.toLowerCase().includes(house)
    );

    show(result);
}

nameInput.oninput = search;
houseInput.onchange = search;

show(characters);

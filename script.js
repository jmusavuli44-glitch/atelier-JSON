let pokemons = [];
const pokeList = document.querySelector(".poke-list"); 
const pokeCount = document.querySelector("#poke-count"); 
const searchInput = document.querySelector("#search"); 
console.log(searchInput); 
searchInput.addEventListener("input", () => {
    console.log(searchInput.value); 
})
fetch("data/pokemons.json" ) 
 .then((response) => response.json()) 
 .then((data) => { 
 pokemons = data;
 console.log(pokemons);
 renderPokemons(pokemons); 
 });


function createPokemonCard(pokemon) {
    const card = document.createElement("article");
    card.classList.add("poke-card");
    
    const img = document.createElement("img"); 
    img.src = pokemon.image; 
    img.alt = pokemon.name;

    const title = document.createElement("h2"); 
    title.textContent = pokemon.name

    const typesList = document.createElement("ul"); 
    pokemon.types.forEach((type) => {
        const li = document.createElement("li")
        li.textContent = type; 
        typesList.appendChild(li); 
    });

    card.appendChild(img); 
    card.appendChild(title); 
    card.appendChild(typesList); 

    return card; 
}

function renderPokemons(list) {
    pokeList.textContent = "";
    
    list.forEach((pokemon) => {
    pokeList.appendChild(createPokemonCard(pokemon)); 
    const word = list.length > 1 ? "pokemons" : "pokemon";}); 
    pokeCount.textContent = `${list.length} ${word}`;
}


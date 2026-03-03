export async function getPokemon(id) {
    rawData = $fetch(`https://pokeapi.co/api/v2/pokemon/${id}/`);
    return rawData;
}
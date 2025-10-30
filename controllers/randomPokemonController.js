const { randomPokemon } = require('../models');

// Insert a new random Pokemon
async function createRandomPokemon(name) {
  try {
    const newPokemon = await randomPokemon.create({ name });
    return newPokemon;
  } catch (error) {
    console.error('Error creating random Pokemon:', error);
  }
}

// Retrieve all random Pokemons
async function getAllRandomPokemons() {
  try {
    const pokemons = await randomPokemon.findAll();
    return pokemons;
  } catch (error) {
    console.error('Error retrieving random Pokemons:', error);
  }
}

module.exports = { createRandomPokemon, getAllRandomPokemons };
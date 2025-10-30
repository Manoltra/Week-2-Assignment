const { pokemonTeam } = require('../models');

// Insert a new Pokemon team
async function createPokemonTeam(team) {
  try {
    const newTeam = await pokemonTeam.create({ team });
    return newTeam;
  } catch (error) {
    console.error('Error creating Pokemon team:', error);
  }
}

// Retrieve all Pokemon teams
async function getAllPokemonTeams() {
  try {
    const teams = await pokemonTeam.findAll();
    return teams;
  } catch (error) {
    console.error('Error retrieving Pokemon teams:', error);
  }
}

module.exports = { createPokemonTeam, getAllPokemonTeams };
const { userName } = require('../models');

// Insert a new user name
async function createUserName(name) {
  try {
    const newUser = await userName.create({ name });
    return newUser;
  } catch (error) {
    console.error('Error creating user name:', error);
  }
}

// Retrieve all user names
async function getAllUserNames() {
  try {
    const users = await userName.findAll();
    return users;
  } catch (error) {
    console.error('Error retrieving user names:', error);
  }
}

module.exports = { createUserName, getAllUserNames };
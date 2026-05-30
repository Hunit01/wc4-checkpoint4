/**
 * User Model
 * In-memory data store simulating a database for student records
 */

// In-memory users array (acts as database for this demo)
const users = [];

/**
 * Find a student by email address
 * @param {string} email
 * @returns {Object|undefined}
 */
const findUserByEmail = (email) => {
  return users.find((user) => user.email === email);
};

/**
 * Find a student by their unique ID
 * @param {string} id
 * @returns {Object|undefined}
 */
const findUserById = (id) => {
  return users.find((user) => user.id === id);
};

/**
 * Add a new student to the store
 * @param {Object} user - New user object
 * @returns {Object} The created user
 */
const createUser = (user) => {
  users.push(user);
  return user;
};

/**
 * Retrieve all registered students (passwords excluded)
 * @returns {Array}
 */
const getAllUsers = () => {
  return users.map(({ password, ...rest }) => rest);
};

module.exports = { findUserByEmail, findUserById, createUser, getAllUsers };